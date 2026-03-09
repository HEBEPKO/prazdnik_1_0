package by.prazdnikart.quiz.dto;

import lombok.Builder;
import lombok.Data;

import java.time.Instant;

@Data
@Builder
public class RegistrationDto {
    private Long id;
    private Long eventId;
    private String eventTitle;
    private Instant registrationTime;
    private String status;
    private String userPhone;
    private String userName;
}

