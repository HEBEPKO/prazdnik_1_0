package by.prazdnikart.quiz.service;

import by.prazdnikart.quiz.dto.RegistrationDto;
import by.prazdnikart.quiz.entity.Event;
import by.prazdnikart.quiz.entity.Registration;
import by.prazdnikart.quiz.entity.User;
import by.prazdnikart.quiz.exception.BadRequestException;
import by.prazdnikart.quiz.exception.ConflictException;
import by.prazdnikart.quiz.repository.EventRepository;
import by.prazdnikart.quiz.repository.RegistrationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.OptimisticLockingFailureException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class RegistrationService {

    private final RegistrationRepository registrationRepository;
    private final EventRepository eventRepository;
    private final TelegramNotificationService telegramNotificationService;
    private final WebSocketNotificationService webSocketNotificationService;

    @Transactional
    public RegistrationDto register(User user, Event event) {
        if (event.getDateTime().isBefore(LocalDateTime.now())) {
            throw new BadRequestException("Нельзя записаться на прошедшее событие");
        }

        registrationRepository.findByUserAndEvent(user, event).ifPresent(r -> {
            if ("ACTIVE".equals(r.getStatus())) {
                throw new ConflictException("Вы уже зарегистрированы на это событие");
            }
        });

        for (int attempt = 0; attempt < 3; attempt++) {
            try {
                if (event.getAvailableSeats() <= 0) {
                    throw new ConflictException("Свободных мест больше нет");
                }

                event.setAvailableSeats(event.getAvailableSeats() - 1);
                eventRepository.saveAndFlush(event);

                Registration reg = Registration.builder()
                        .event(event)
                        .user(user)
                        .status("ACTIVE")
                        .build();
                Registration saved = registrationRepository.save(reg);

                sendNotifications(saved);

                return toDto(saved);
            } catch (OptimisticLockingFailureException ex) {
                log.warn("Optimistic lock conflict, retry attempt {}", attempt + 1);
                event = eventRepository.findById(event.getId()).orElseThrow();
            }
        }

        throw new ConflictException("Не удалось забронировать место, попробуйте ещё раз");
    }

    @Transactional
    public RegistrationDto cancel(User user, Event event) {
        Registration reg = registrationRepository.findByUserAndEvent(user, event)
                .orElseThrow(() -> new BadRequestException("Вы не зарегистрированы на это событие"));

        if (!"ACTIVE".equals(reg.getStatus())) {
            throw new BadRequestException("Регистрация уже отменена");
        }

        if (!canCancel(event)) {
            throw new BadRequestException("Нельзя отменить запись менее чем за 24 часа до события");
        }

        reg.setStatus("CANCELLED");

        int newAvailable = Math.min(event.getAvailableSeats() + 1, event.getTotalSeats());
        event.setAvailableSeats(newAvailable);
        eventRepository.save(event);

        return toDto(reg);
    }

    public List<RegistrationDto> getUserRegistrations(User user) {
        return registrationRepository.findByUserAndStatus(user, "ACTIVE").stream()
                .map(this::toDto)
                .toList();
    }

    public List<RegistrationDto> getRegistrationsForEvent(Event event) {
        return registrationRepository.findByEvent(event).stream()
                .map(this::toDto)
                .toList();
    }

    public long countActiveRegistrations(Event event) {
        return registrationRepository.countByEventAndStatus(event, "ACTIVE");
    }

    private boolean canCancel(Event event) {
        Instant eventInstant = event.getDateTime().atZone(ZoneId.systemDefault()).toInstant();
        Duration diff = Duration.between(Instant.now(), eventInstant);
        return diff.toHours() >= 24;
    }

    private void sendNotifications(Registration reg) {
        try {
            telegramNotificationService.notifyNewRegistration(reg);
        } catch (Exception e) {
            log.warn("Telegram notify failed", e);
        }
        try {
            webSocketNotificationService.notifyNewRegistration(reg);
        } catch (Exception e) {
            log.warn("WebSocket notify failed", e);
        }
    }

    private RegistrationDto toDto(Registration r) {
        return RegistrationDto.builder()
                .id(r.getId())
                .eventId(r.getEvent().getId())
                .eventTitle(r.getEvent().getTitle())
                .registrationTime(r.getRegistrationTime())
                .status(r.getStatus())
                .userPhone(r.getUser().getPhoneNumber())
                .userName(r.getUser().getName())
                .build();
    }
}

