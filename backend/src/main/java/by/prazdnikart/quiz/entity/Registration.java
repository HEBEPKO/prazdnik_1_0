package by.prazdnikart.quiz.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(
        name = "registrations",
        uniqueConstraints = @UniqueConstraint(columnNames = {"phone_number", "event_id"})
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Registration {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false, fetch = FetchType.LAZY)
    private Event event;

    @Column(name = "participant_name", nullable = false, length = 100)
    private String participantName;

    @Column(name = "phone_number", nullable = false, length = 20)
    private String phoneNumber;

    @Column(name = "team_size", nullable = false)
    private Integer teamSize;

    @Column(name = "ticket_id", nullable = false, unique = true, length = 36)
    private String ticketId;

    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private Instant registrationTime;

    @Column(nullable = false, length = 20)
    private String status; // ACTIVE, CANCELLED
}
