package by.prazdnikart.quiz.repository;

import by.prazdnikart.quiz.entity.Event;
import by.prazdnikart.quiz.entity.Registration;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface RegistrationRepository extends JpaRepository<Registration, Long> {
    List<Registration> findByEvent(Event event);
    Optional<Registration> findByPhoneNumberAndEvent(String phoneNumber, Event event);
    List<Registration> findByPhoneNumberAndStatus(String phoneNumber, String status);
    List<Registration> findByEventAndStatus(Event event, String status);
    long countByEventAndStatus(Event event, String status);
    Optional<Registration> findByTicketId(String ticketId);
}
