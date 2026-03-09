package by.prazdnikart.quiz.service;

import by.prazdnikart.quiz.entity.Event;
import by.prazdnikart.quiz.repository.EventRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
class EventServiceTest {

    @Autowired
    private EventRepository eventRepository;

    @Test
    void shouldReturnOnlyUpcomingNotDeletedEvents() {
        eventRepository.save(Event.builder()
                .title("Old")
                .dateTime(LocalDateTime.now().minusDays(1))
                .location("X")
                .price(BigDecimal.TEN)
                .totalSeats(10)
                .availableSeats(10)
                .deleted(false)
                .build());
        eventRepository.save(Event.builder()
                .title("Upcoming")
                .dateTime(LocalDateTime.now().plusDays(1))
                .location("Y")
                .price(BigDecimal.TEN)
                .totalSeats(10)
                .availableSeats(10)
                .deleted(false)
                .build());
        eventRepository.save(Event.builder()
                .title("Deleted")
                .dateTime(LocalDateTime.now().plusDays(2))
                .location("Z")
                .price(BigDecimal.TEN)
                .totalSeats(10)
                .availableSeats(10)
                .deleted(true)
                .build());

        List<Event> res = eventRepository
                .findByDeletedFalseAndDateTimeAfterOrderByDateTimeAsc(LocalDateTime.now());

        assertThat(res).hasSize(1);
        assertThat(res.get(0).getTitle()).isEqualTo("Upcoming");
    }
}

