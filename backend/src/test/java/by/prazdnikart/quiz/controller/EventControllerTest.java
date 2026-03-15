package by.prazdnikart.quiz.controller;

import by.prazdnikart.quiz.service.dto.EventDto;
import by.prazdnikart.quiz.service.EventService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import static org.hamcrest.Matchers.hasSize;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(EventController.class)
@AutoConfigureMockMvc(addFilters = false)
@ActiveProfiles("test")
class EventControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private EventService eventService;

    @Test
    void list_returnsEvents() throws Exception {
        EventDto dto = EventDto.builder()
                .id(1L)
                .title("Quiz")
                .dateTime(LocalDateTime.now().plusDays(1))
                .location("Minsk")
                .price(BigDecimal.TEN)
                .totalSeats(10)
                .availableSeats(10)
                .build();
        when(eventService.getUpcomingEvents()).thenReturn(List.of(dto));

        mockMvc.perform(get("/api/events"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].title").value("Quiz"));
    }

    @Test
    void get_returnsEvent() throws Exception {
        EventDto dto = EventDto.builder()
                .id(1L)
                .title("Quiz")
                .dateTime(LocalDateTime.now().plusDays(1))
                .location("Minsk")
                .price(BigDecimal.TEN)
                .totalSeats(10)
                .availableSeats(10)
                .build();
        when(eventService.getPublicEventDto(1L)).thenReturn(dto);

        mockMvc.perform(get("/api/events/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("Quiz"))
                .andExpect(jsonPath("$.id").value(1));
    }
}
