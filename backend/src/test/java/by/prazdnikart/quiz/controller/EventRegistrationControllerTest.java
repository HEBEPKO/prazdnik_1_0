package by.prazdnikart.quiz.controller;

import by.prazdnikart.quiz.entity.Event;
import by.prazdnikart.quiz.entity.Registration;
import by.prazdnikart.quiz.service.EventService;
import by.prazdnikart.quiz.service.RegistrationService;
import by.prazdnikart.quiz.service.dto.RegistrationDto;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(EventRegistrationController.class)
@AutoConfigureMockMvc(addFilters = false)
@ActiveProfiles("test")
class EventRegistrationControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private EventService eventService;

    @MockBean
    private RegistrationService registrationService;

    @Test
    void register_validRequest_returnsRegistration() throws Exception {
        Event event = Event.builder()
                .id(1L)
                .title("Quiz")
                .dateTime(LocalDateTime.now().plusDays(1))
                .location("Minsk")
                .price(BigDecimal.TEN)
                .totalSeats(10)
                .availableSeats(10)
                .build();
        when(eventService.getEventOrThrow(1L)).thenReturn(event);

        RegistrationDto dto = RegistrationDto.builder()
                .id(1L)
                .eventId(1L)
                .eventTitle("Quiz")
                .participantName("Ivan")
                .phoneNumber("+375291234567")
                .teamSize(2)
                .ticketId("ticket-123")
                .build();
        when(registrationService.register(any(), any())).thenReturn(dto);

        String body = """
                {"name":"Ivan","phone":"+375291234567","teamSize":2}
                """;

        mockMvc.perform(post("/api/events/1/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.participantName").value("Ivan"))
                .andExpect(jsonPath("$.ticketId").value("ticket-123"));
    }

    @Test
    void getByPhone_returnsRegistrations() throws Exception {
        RegistrationDto dto = RegistrationDto.builder()
                .id(1L)
                .eventTitle("Quiz")
                .participantName("Ivan")
                .build();
        when(registrationService.getRegistrationsByPhone("+375291234567")).thenReturn(List.of(dto));

        mockMvc.perform(get("/api/registrations").param("phone", "+375291234567"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].participantName").value("Ivan"));
    }

    @Test
    void getTicket_returnsTicket() throws Exception {
        RegistrationDto dto = RegistrationDto.builder()
                .ticketId("t1")
                .eventTitle("Quiz")
                .participantName("Ivan")
                .build();
        when(registrationService.getTicketByTicketId("t1")).thenReturn(dto);

        mockMvc.perform(get("/api/tickets/t1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.ticketId").value("t1"))
                .andExpect(jsonPath("$.eventTitle").value("Quiz"));
    }
}
