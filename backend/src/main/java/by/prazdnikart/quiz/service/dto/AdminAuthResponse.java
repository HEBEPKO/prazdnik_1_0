package by.prazdnikart.quiz.service.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AdminAuthResponse {
    private String token;
    private Long adminId;
    private String username;
    private String role;
}

