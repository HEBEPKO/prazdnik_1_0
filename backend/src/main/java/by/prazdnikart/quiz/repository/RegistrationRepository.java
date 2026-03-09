package by.prazdnikart.quiz.repository;

import by.prazdnikart.quiz.entity.Event;
import by.prazdnikart.quiz.entity.Registration;
import by.prazdnikart.quiz.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface RegistrationRepository extends JpaRepository<Registration, Long> {
    List<Registration> findByUser(User user);
    List<Registration> findByEvent(Event event);
    Optional<Registration> findByUserAndEvent(User user, Event event);
    List<Registration> findByEventAndStatus(Event event, String status);
    List<Registration> findByUserAndStatus(User user, String status);
    long countByEventAndStatus(Event event, String status);
}

