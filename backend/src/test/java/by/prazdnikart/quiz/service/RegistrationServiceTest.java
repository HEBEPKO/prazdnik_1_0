package by.prazdnikart.quiz.service;

import by.prazdnikart.quiz.entity.Event;
import by.prazdnikart.quiz.entity.Registration;
import by.prazdnikart.quiz.exception.BadRequestException;
import by.prazdnikart.quiz.exception.ConflictException;
import by.prazdnikart.quiz.exception.NotFoundException;
import by.prazdnikart.quiz.repository.EventRepository;
import by.prazdnikart.quiz.repository.RegistrationRepository;
import by.prazdnikart.quiz.service.dto.RegisterEventRequest;
import by.prazdnikart.quiz.service.dto.RegistrationDto;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class RegistrationServiceTest {

    @Mock
    private RegistrationRepository registrationRepository;
    @Mock
    private EventRepository eventRepository;
    @Mock
    private TelegramNotificationService telegramNotificationService;
    @Mock
    private WebSocketNotificationService webSocketNotificationService;

    @InjectMocks
    private RegistrationService registrationService;

    private Event event;
    private RegisterEventRequest request;

    @BeforeEach
    void setUp() {
        event = Event.builder()
                .id(1L)
                .title("Quiz")
                .dateTime(LocalDateTime.now().plusDays(1))
                .location("Minsk")
                .price(BigDecimal.TEN)
                .totalSeats(10)
                .availableSeats(10)
                .deleted(false)
                .build();
        request = new RegisterEventRequest();
        request.setName("Ivan");
        request.setPhone("+375291234567");
        request.setTeamSize(2);
    }

    @Test
    void register_pastEvent_throws() {
        event.setDateTime(LocalDateTime.now().minusDays(1));

        assertThatThrownBy(() -> registrationService.register(event, request))
                .isInstanceOf(BadRequestException.class)
                .hasMessageContaining("прошедшее");
    }

    @Test
    void register_alreadyRegistered_throws() {
        Registration existing = Registration.builder().status("ACTIVE").build();
        when(registrationRepository.findByPhoneNumberAndEvent(request.getPhone(), event))
                .thenReturn(Optional.of(existing));

        assertThatThrownBy(() -> registrationService.register(event, request))
                .isInstanceOf(ConflictException.class)
                .hasMessageContaining("уже зарегистрирован");
    }

    @Test
    void register_noSeats_throws() {
        event.setAvailableSeats(1);

        assertThatThrownBy(() -> registrationService.register(event, request))
                .isInstanceOf(ConflictException.class)
                .hasMessageContaining("Недостаточно");
    }

    @Test
    void register_success_returnsDto() {
        when(registrationRepository.findByPhoneNumberAndEvent(request.getPhone(), event))
                .thenReturn(Optional.empty());
        Registration saved = Registration.builder()
                .id(1L)
                .event(event)
                .participantName("Ivan")
                .phoneNumber("+375291234567")
                .teamSize(2)
                .ticketId("ticket-123")
                .status("ACTIVE")
                .build();
        when(registrationRepository.save(any())).thenReturn(saved);
        when(eventRepository.saveAndFlush(any())).thenReturn(event);

        RegistrationDto result = registrationService.register(event, request);

        assertThat(result.getParticipantName()).isEqualTo("Ivan");
        assertThat(result.getTicketId()).isEqualTo("ticket-123");
        assertThat(event.getAvailableSeats()).isEqualTo(8);
    }

    @Test
    void getTicketByTicketId_notFound_throws() {
        when(registrationRepository.findByTicketId("bad")).thenReturn(Optional.empty());

        assertThatThrownBy(() -> registrationService.getTicketByTicketId("bad"))
                .isInstanceOf(NotFoundException.class)
                .hasMessageContaining("Билет не найден");
    }

    @Test
    void getTicketByTicketId_inactive_throws() {
        Registration reg = Registration.builder().status("CANCELLED").event(event).build();
        when(registrationRepository.findByTicketId("t1")).thenReturn(Optional.of(reg));

        assertThatThrownBy(() -> registrationService.getTicketByTicketId("t1"))
                .isInstanceOf(NotFoundException.class)
                .hasMessageContaining("недействителен");
    }

    @Test
    void getRegistrationsByPhone_returnsList() {
        Registration reg = Registration.builder()
                .id(1L)
                .event(event)
                .participantName("Ivan")
                .phoneNumber("+375291234567")
                .teamSize(2)
                .ticketId("t1")
                .status("ACTIVE")
                .build();
        when(registrationRepository.findByPhoneNumberAndStatus("+375291234567", "ACTIVE"))
                .thenReturn(List.of(reg));

        List<RegistrationDto> result = registrationService.getRegistrationsByPhone("+375291234567");

        assertThat(result).hasSize(1);
        assertThat(result.get(0).getParticipantName()).isEqualTo("Ivan");
    }

    @Test
    void countActiveRegistrations_returnsCount() {
        when(registrationRepository.countByEventAndStatus(event, "ACTIVE")).thenReturn(5L);

        long count = registrationService.countActiveRegistrations(event);

        assertThat(count).isEqualTo(5);
    }
}
