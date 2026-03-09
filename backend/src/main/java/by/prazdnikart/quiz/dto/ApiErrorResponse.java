package by.prazdnikart.quiz.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ApiErrorResponse {
    private String error;
    private int status;
}

