package by.prazdnikart.quiz.service;

import by.prazdnikart.quiz.service.dto.RegisterEventRequest;
import by.prazdnikart.quiz.service.dto.RegistrationDto;
import by.prazdnikart.quiz.entity.Event;
import by.prazdnikart.quiz.entity.Registration;
import by.prazdnikart.quiz.exception.BadRequestException;
import by.prazdnikart.quiz.exception.ConflictException;
import by.prazdnikart.quiz.exception.NotFoundException;
import by.prazdnikart.quiz.repository.EventRepository;
import by.prazdnikart.quiz.repository.RegistrationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.OptimisticLockingFailureException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.ZoneId;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class RegistrationService {

    private final RegistrationRepository registrationRepository;
    private final EventRepository eventRepository;
    private final TelegramNotificationService telegramNotificationService;
    private final WebSocketNotificationService webSocketNotificationService;

    @Transactional
    public RegistrationDto register(Event event, RegisterEventRequest request) {
        if (event.getDateTime().isBefore(java.time.LocalDateTime.now())) {
            throw new BadRequestException("Нельзя записаться на прошедшее событие");
        }

        registrationRepository.findByPhoneNumberAndEvent(request.getPhone(), event).ifPresent(r -> {
            if ("ACTIVE".equals(r.getStatus())) {
                throw new ConflictException("Этот номер уже зарегистрирован на это событие");
            }
        });

        int seatsNeeded = request.getTeamSize();
        for (int attempt = 0; attempt < 3; attempt++) {
            try {
                if (event.getAvailableSeats() < seatsNeeded) {
                    throw new ConflictException("Недостаточно свободных мест");
                }

                event.setAvailableSeats(event.getAvailableSeats() - seatsNeeded);
                eventRepository.saveAndFlush(event);

                String ticketId = UUID.randomUUID().toString();

                Registration reg = Registration.builder()
                        .event(event)
                        .participantName(request.getName())
                        .phoneNumber(request.getPhone())
                        .teamSize(request.getTeamSize())
                        .ticketId(ticketId)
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

    public List<RegistrationDto> getRegistrationsForEvent(Event event) {
        return registrationRepository.findByEvent(event).stream()
                .map(this::toDto)
                .toList();
    }

    public List<RegistrationDto> getRegistrationsByPhone(String phone) {
        return registrationRepository.findByPhoneNumberAndStatus(phone, "ACTIVE").stream()
                .map(this::toDto)
                .toList();
    }

    public long countActiveRegistrations(Event event) {
        return registrationRepository.countByEventAndStatus(event, "ACTIVE");
    }

    public RegistrationDto getTicketByTicketId(String ticketId) {
        Registration reg = registrationRepository.findByTicketId(ticketId)
                .orElseThrow(() -> new NotFoundException("Билет не найден"));
        if (!"ACTIVE".equals(reg.getStatus())) {
            throw new NotFoundException("Билет недействителен");
        }
        return toDto(reg);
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
                .eventLocation(r.getEvent().getLocation())
                .eventDateTime(r.getEvent().getDateTime())
                .eventPrice(r.getEvent().getPrice())
                .registrationTime(r.getRegistrationTime())
                .status(r.getStatus())
                .participantName(r.getParticipantName())
                .phoneNumber(r.getPhoneNumber())
                .teamSize(r.getTeamSize())
                .ticketId(r.getTicketId())
                .build();
    }
}
