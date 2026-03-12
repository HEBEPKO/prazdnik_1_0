package by.prazdnikart.quiz.service;

import by.prazdnikart.quiz.service.dto.RegistrationDto;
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
                .eventDateTime(registration.getEvent().getDateTime())
                .registrationTime(registration.getRegistrationTime())
                .status(registration.getStatus())
                .participantName(registration.getParticipantName())
                .phoneNumber(registration.getPhoneNumber())
                .teamSize(registration.getTeamSize())
                .ticketId(registration.getTicketId())
                .build();
        messagingTemplate.convertAndSend("/topic/registrations", dto);
    }
}
