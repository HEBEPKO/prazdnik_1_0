package by.prazdnikart.quiz.service.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
public class EventDto {
    private Long id;
    private String title;
    private String description;
    private LocalDateTime dateTime;
    private String location;
    private BigDecimal price;
    private Integer totalSeats;
    private Integer availableSeats;
    private String imageUrl;
}

