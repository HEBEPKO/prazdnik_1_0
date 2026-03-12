package by.prazdnikart.quiz.service.dto;

import lombok.Builder;
import lombok.Data;

import java.time.Instant;
import java.time.LocalDateTime;

@Data
@Builder
public class RegistrationDto {
    private Long id;
    private Long eventId;
    private String eventTitle;
    private LocalDateTime eventDateTime;
    private Instant registrationTime;
    private String status;
    private String participantName;
    private String phoneNumber;
    private Integer teamSize;
    private String ticketId;
}
