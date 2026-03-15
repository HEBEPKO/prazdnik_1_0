package by.prazdnikart.quiz.service;

import by.prazdnikart.quiz.entity.Event;
import by.prazdnikart.quiz.exception.BadRequestException;
import by.prazdnikart.quiz.exception.NotFoundException;
import by.prazdnikart.quiz.repository.EventRepository;
import by.prazdnikart.quiz.service.dto.EventCreateUpdateRequest;
import by.prazdnikart.quiz.service.dto.EventDto;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class EventServiceTest {

    @Mock
    private EventRepository eventRepository;

    @InjectMocks
    private EventService eventService;

    private Event event;

    @BeforeEach
    void setUp() {
        event = Event.builder()
                .id(1L)
                .title("Test Event")
                .description("Desc")
                .dateTime(LocalDateTime.now().plusDays(1))
                .location("Minsk")
                .price(new BigDecimal("10.00"))
                .totalSeats(20)
                .availableSeats(20)
                .deleted(false)
                .build();
    }

    @Test
    void getUpcomingEvents_returnsEventsFromRepository() {
        when(eventRepository.findByDeletedFalseAndDateTimeAfterOrderByDateTimeAsc(any()))
                .thenReturn(List.of(event));

        List<EventDto> result = eventService.getUpcomingEvents();

        assertThat(result).hasSize(1);
        assertThat(result.get(0).getTitle()).isEqualTo("Test Event");
    }

    @Test
    void getPublicEventDto_throwsWhenNotFound() {
        when(eventRepository.findById(999L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> eventService.getPublicEventDto(999L))
                .isInstanceOf(NotFoundException.class)
                .hasMessageContaining("Событие не найдено");
    }

    @Test
    void getPublicEventDto_throwsWhenDeleted() {
        event.setDeleted(true);
        when(eventRepository.findById(1L)).thenReturn(Optional.of(event));

        assertThatThrownBy(() -> eventService.getPublicEventDto(1L))
                .isInstanceOf(NotFoundException.class);
    }

    @Test
    void createEvent_validRequest_createsEvent() {
        EventCreateUpdateRequest req = new EventCreateUpdateRequest();
        req.setTitle("New");
        req.setDateTime(LocalDateTime.now().plusDays(2));
        req.setLocation("Loc");
        req.setPrice(BigDecimal.ONE);
        req.setTotalSeats(10);

        Event saved = Event.builder()
                .id(2L)
                .title("New")
                .dateTime(req.getDateTime())
                .location("Loc")
                .price(BigDecimal.ONE)
                .totalSeats(10)
                .availableSeats(10)
                .deleted(false)
                .build();
        when(eventRepository.save(any())).thenReturn(saved);

        EventDto result = eventService.createEvent(req, null);

        assertThat(result.getTitle()).isEqualTo("New");
        assertThat(result.getTotalSeats()).isEqualTo(10);
    }

    @Test
    void createEvent_pastDate_throws() {
        EventCreateUpdateRequest req = new EventCreateUpdateRequest();
        req.setTitle("New");
        req.setDateTime(LocalDateTime.now().minusDays(1));
        req.setLocation("Loc");
        req.setPrice(BigDecimal.ONE);
        req.setTotalSeats(10);

        assertThatThrownBy(() -> eventService.createEvent(req, null))
                .isInstanceOf(BadRequestException.class)
                .hasMessageContaining("прошлом");
    }

    @Test
    void updateEvent_validRequest_updatesEvent() {
        EventCreateUpdateRequest req = new EventCreateUpdateRequest();
        req.setTitle("Updated");
        req.setDateTime(LocalDateTime.now().plusDays(3));
        req.setLocation("NewLoc");
        req.setPrice(new BigDecimal("15"));
        req.setTotalSeats(25);

        when(eventRepository.findById(1L)).thenReturn(Optional.of(event));

        EventDto result = eventService.updateEvent(1L, req, null);

        assertThat(event.getTitle()).isEqualTo("Updated");
        assertThat(event.getTotalSeats()).isEqualTo(25);
    }

    @Test
    void updateEvent_totalSeatsBelowOccupied_throws() {
        event.setAvailableSeats(5);
        event.setTotalSeats(10);
        EventCreateUpdateRequest req = new EventCreateUpdateRequest();
        req.setTitle("T");
        req.setDateTime(LocalDateTime.now().plusDays(1));
        req.setLocation("L");
        req.setPrice(BigDecimal.ONE);
        req.setTotalSeats(3);

        when(eventRepository.findById(1L)).thenReturn(Optional.of(event));

        assertThatThrownBy(() -> eventService.updateEvent(1L, req, null))
                .isInstanceOf(BadRequestException.class)
                .hasMessageContaining("уменьшить");
    }

    @Test
    void softDelete_setsDeleted() {
        when(eventRepository.findById(1L)).thenReturn(Optional.of(event));

        eventService.softDelete(1L);

        assertThat(event.isDeleted()).isTrue();
    }
}
