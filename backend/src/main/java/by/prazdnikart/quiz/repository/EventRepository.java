package by.prazdnikart.quiz.repository;

import by.prazdnikart.quiz.entity.Event;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface EventRepository extends JpaRepository<Event, Long> {
    List<Event> findByDeletedFalseAndDateTimeAfterOrderByDateTimeAsc(LocalDateTime from);
    List<Event> findByDeletedFalseOrderByDateTimeAsc();
}

