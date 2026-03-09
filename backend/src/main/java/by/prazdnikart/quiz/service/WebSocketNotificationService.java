package by.prazdnikart.quiz.service;

import by.prazdnikart.quiz.dto.RegistrationDto;
import by.prazdnikart.quiz.entity.Registration;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class WebSocketNotificationService {

    private final SimpMessagingTemplate messagingTemplate;

    public void notifyNewRegistration(Registration registration) {
        RegistrationDto dto = RegistrationDto.builder()
                .id(registration.getId())
                .eventId(registration.getEvent().getId())
                .eventTitle(registration.getEvent().getTitle())
                .registrationTime(registration.getRegistrationTime())
                .status(registration.getStatus())
                .userPhone(registration.getUser().getPhoneNumber())
                .userName(registration.getUser().getName())
                .build();
        messagingTemplate.convertAndSend("/topic/registrations", dto);
    }
}

