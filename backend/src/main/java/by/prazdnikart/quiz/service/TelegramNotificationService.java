package by.prazdnikart.quiz.service;

import by.prazdnikart.quiz.entity.Registration;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.format.DateTimeFormatter;

@Service
@Slf4j
public class TelegramNotificationService {

    @Value("${telegram.bot.token:}")
    private String botToken;

    @Value("${telegram.bot.chat-id:}")
    private String chatId;

    private final RestTemplate restTemplate = new RestTemplate();
    private static final DateTimeFormatter DT_FORMAT = DateTimeFormatter.ofPattern("dd.MM.yyyy HH:mm");

    public void notifyNewRegistration(Registration registration) {
        if (botToken == null || botToken.isBlank() || chatId == null || chatId.isBlank()) {
            log.warn("Telegram: TELEGRAM_BOT_TOKEN или TELEGRAM_CHAT_ID не заданы. Добавьте в .env в корне проекта.");
            return;
        }

        String eventDateTime = registration.getEvent().getDateTime().format(DT_FORMAT);
        String text = String.format(
                "Новая регистрация:\nСобытие: %s\nДата и время: %s\nИмя: %s\nТелефон: %s\nКоличество человек в команде: %d",
                registration.getEvent().getTitle(),
                eventDateTime,
                registration.getParticipantName(),
                registration.getPhoneNumber(),
                registration.getTeamSize()
        );

        String url = "https://api.telegram.org/bot" + botToken + "/sendMessage";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        String body = """
                {"chat_id":"%s","text":"%s"}
                """.formatted(chatId, text.replace("\"", "\\\"").replace("\n", "\\n"));

        try {
            restTemplate.exchange(url, HttpMethod.POST, new HttpEntity<>(body, headers), String.class);
            log.info("Telegram: уведомление отправлено в чат {}", chatId);
        } catch (Exception e) {
            log.error("Telegram: ошибка отправки — {}", e.getMessage());
            throw e;
        }
    }
}
