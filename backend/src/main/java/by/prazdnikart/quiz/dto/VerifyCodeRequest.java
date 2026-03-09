package by.prazdnikart.quiz.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

@Data
public class VerifyCodeRequest {
    @NotBlank
    @Pattern(regexp = "^\\+?\\d{7,15}$", message = "Некорректный формат номера телефона")
    private String phoneNumber;

    @NotBlank
    private String code;

    private String name;
}

