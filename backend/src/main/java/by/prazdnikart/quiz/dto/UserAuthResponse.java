package by.prazdnikart.quiz.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class UserAuthResponse {
    private String token;
    private Long userId;
    private String phoneNumber;
    private String name;
}

