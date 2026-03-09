package by.prazdnikart.quiz.service;

import by.prazdnikart.quiz.entity.Registration;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
@Slf4j
public class TelegramNotificationService {

    @Value("${telegram.bot.token:}")
    private String botToken;

    @Value("${telegram.bot.chat-id:}")
    private String chatId;

    private final RestTemplate restTemplate = new RestTemplate();

    public void notifyNewRegistration(Registration registration) {
        if (botToken == null || botToken.isBlank() || chatId == null || chatId.isBlank()) {
            log.info("Telegram config not set, skip notify");
            return;
        }

        String text = String.format("Новая регистрация: %s на \"%s\"",
                registration.getUser().getPhoneNumber(),
                registration.getEvent().getTitle());

        String url = "https://api.telegram.org/bot" + botToken + "/sendMessage";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        String body = """
                {"chat_id":"%s","text":"%s"}
                """.formatted(chatId, text.replace("\"", "\\\""));

        restTemplate.exchange(url, HttpMethod.POST, new HttpEntity<>(body, headers), String.class);
    }
}

