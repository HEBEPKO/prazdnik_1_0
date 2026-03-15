package by.prazdnikart.quiz.service.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class RegisterEventRequest {

    @NotBlank(message = "Укажите имя")
    @Size(max = 100)
    private String name;

    @NotBlank(message = "Укажите телефон")
    @Pattern(regexp = "^\\+?\\d{7,15}$", message = "Некорректный формат телефона")
    private String phone;

    @NotNull(message = "Укажите количество человек в команде")
    @Min(value = 1, message = "Минимум 1 человек")
    @Max(value = 50, message = "Максимум 50 человек")
    private Integer teamSize;
}
