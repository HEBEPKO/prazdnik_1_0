package by.prazdnikart.quiz.controller;

import by.prazdnikart.quiz.service.dto.EventDto;
import by.prazdnikart.quiz.service.EventService;
import by.prazdnikart.quiz.service.FileStorageService;
import by.prazdnikart.quiz.service.RegistrationService;
import by.prazdnikart.quiz.service.dto.RegistrationDto;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(AdminController.class)
@ActiveProfiles("test")
class AdminControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private EventService eventService;

    @MockBean
    private FileStorageService fileStorageService;

    @MockBean
    private RegistrationService registrationService;

    @Test
    @WithMockUser(roles = "ADMIN")
    void listEvents_returnsEvents() throws Exception {
        EventDto dto = EventDto.builder()
                .id(1L)
                .title("Quiz")
                .dateTime(LocalDateTime.now().plusDays(1))
                .location("Minsk")
                .price(BigDecimal.TEN)
                .totalSeats(10)
                .availableSeats(10)
                .build();
        when(eventService.getAllEventsForAdmin()).thenReturn(List.of(dto));

        mockMvc.perform(get("/api/admin/events"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].title").value("Quiz"));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void getEvent_returnsEvent() throws Exception {
        EventDto dto = EventDto.builder()
                .id(1L)
                .title("Quiz")
                .build();
        by.prazdnikart.quiz.entity.Event event = new by.prazdnikart.quiz.entity.Event();
        when(eventService.getEventOrThrow(1L)).thenReturn(event);
        when(eventService.toDto(any())).thenReturn(dto);

        mockMvc.perform(get("/api/admin/events/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("Quiz"));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void eventRegistrations_returnsList() throws Exception {
        RegistrationDto dto = RegistrationDto.builder()
                .id(1L)
                .participantName("Ivan")
                .build();
        when(registrationService.getRegistrationsForEvent(any())).thenReturn(List.of(dto));
        when(eventService.getEventOrThrow(1L)).thenReturn(new by.prazdnikart.quiz.entity.Event());

        mockMvc.perform(get("/api/admin/events/1/registrations"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].participantName").value("Ivan"));
    }

    @Test
    void listEvents_withoutAuth_returns401() throws Exception {
        mockMvc.perform(get("/api/admin/events"))
                .andExpect(status().isUnauthorized());
    }
}
