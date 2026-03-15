package by.prazdnikart.quiz.service;

import by.prazdnikart.quiz.service.dto.EventCreateUpdateRequest;
import by.prazdnikart.quiz.service.dto.EventDto;
import by.prazdnikart.quiz.entity.Event;
import by.prazdnikart.quiz.exception.BadRequestException;
import by.prazdnikart.quiz.exception.NotFoundException;
import by.prazdnikart.quiz.repository.EventRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EventService {

    private final EventRepository eventRepository;

    public List<EventDto> getUpcomingEvents() {
        return eventRepository
                .findByDeletedFalseAndDateTimeAfterOrderByDateTimeAsc(LocalDateTime.now())
                .stream()
                .map(this::toDto)
                .toList();
    }

    public List<EventDto> getAllEventsForAdmin() {
        return eventRepository.findByDeletedFalseOrderByDateTimeAsc()
                .stream()
                .map(this::toDto)
                .toList();
    }

    public EventDto getPublicEventDto(Long id) {
        Event e = eventRepository.findById(id)
                .filter(ev -> !ev.isDeleted())
                .orElseThrow(() -> new NotFoundException("Событие не найдено"));
        return toDto(e);
    }

    public Event getEventOrThrow(Long id) {
        return eventRepository.findById(id)
                .filter(ev -> !ev.isDeleted())
                .orElseThrow(() -> new NotFoundException("Событие не найдено"));
    }

    @Transactional
    public EventDto createEvent(EventCreateUpdateRequest req, String imageUrl) {
        validateDate(req.getDateTime());
        Event event = Event.builder()
                .title(req.getTitle())
                .description(req.getDescription())
                .dateTime(req.getDateTime())
                .location(req.getLocation())
                .price(req.getPrice())
                .totalSeats(req.getTotalSeats())
                .availableSeats(req.getTotalSeats())
                .imageUrl(imageUrl)
                .deleted(false)
                .build();
        return toDto(eventRepository.save(event));
    }

    @Transactional
    public EventDto updateEvent(Long id, EventCreateUpdateRequest req, String imageUrl) {
        Event event = getEventOrThrow(id);
        validateDate(req.getDateTime());

        event.setTitle(req.getTitle());
        event.setDescription(req.getDescription());
        event.setDateTime(req.getDateTime());
        event.setLocation(req.getLocation());
        event.setPrice(req.getPrice());

        int newTotal = req.getTotalSeats();
        if (newTotal < 1) {
            throw new BadRequestException("totalSeats должен быть >= 1");
        }

        int occupied = Math.max(0, event.getTotalSeats() - event.getAvailableSeats());
        if (newTotal < occupied) {
            throw new BadRequestException("Нельзя уменьшить totalSeats ниже количества уже зарегистрированных");
        }
        event.setTotalSeats(newTotal);
        event.setAvailableSeats(newTotal - occupied);

        if (imageUrl != null) {
            event.setImageUrl(imageUrl);
        }
        return toDto(event);
    }

    @Transactional
    public void softDelete(Long id) {
        Event event = getEventOrThrow(id);
        event.setDeleted(true);
    }

    private void validateDate(LocalDateTime dateTime) {
        if (dateTime.isBefore(LocalDateTime.now().minusMinutes(1))) {
            throw new BadRequestException("Дата события не может быть в прошлом");
        }
    }

    public EventDto toDto(Event e) {
        return EventDto.builder()
                .id(e.getId())
                .title(e.getTitle())
                .description(e.getDescription())
                .dateTime(e.getDateTime())
                .location(e.getLocation())
                .price(e.getPrice())
                .totalSeats(e.getTotalSeats())
                .availableSeats(e.getAvailableSeats())
                .imageUrl(e.getImageUrl())
                .build();
    }
}

