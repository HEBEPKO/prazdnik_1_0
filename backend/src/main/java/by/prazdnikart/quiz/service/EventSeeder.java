package by.prazdnikart.quiz.service;

import by.prazdnikart.quiz.entity.Event;
import by.prazdnikart.quiz.repository.EventRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Component
@Order(2)
@RequiredArgsConstructor
@Slf4j
public class EventSeeder implements CommandLineRunner {

    private final EventRepository eventRepository;

    @Value("${app.event.seed-enabled:true}")
    private boolean seedEnabled;

    @Override
    public void run(String... args) {
        if (!seedEnabled) return;
        LocalDateTime now = LocalDateTime.now();
        boolean hasUpcoming = !eventRepository
                .findByDeletedFalseAndDateTimeAfterOrderByDateTimeAsc(now)
                .isEmpty();
        if (hasUpcoming) return;

        Event e1 = Event.builder()
                .title("Квиз «Праздник-АРТ»")
                .description("Увлекательный квиз для команд. Вопросы на логику, эрудицию и чувство юмора.")
                .dateTime(now.plusDays(7).withHour(19).withMinute(0))
                .location("Минск, ул. Примерная, 1")
                .price(new BigDecimal("15.00"))
                .totalSeats(50)
                .availableSeats(50)
                .deleted(false)
                .build();

        Event e2 = Event.builder()
                .title("Квиз «Вечерний Мозгобой»")
                .description("Классический формат квиза: 5 раундов, призы для победителей.")
                .dateTime(now.plusDays(14).withHour(20).withMinute(0))
                .location("Минск, пр. Независимости, 10")
                .price(new BigDecimal("12.00"))
                .totalSeats(30)
                .availableSeats(30)
                .deleted(false)
                .build();

        eventRepository.save(e1);
        eventRepository.save(e2);
        log.info("Seeded 2 upcoming test events (no future events were in DB)");
    }
}
