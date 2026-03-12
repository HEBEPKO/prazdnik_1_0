package by.prazdnikart.quiz.controller;

import by.prazdnikart.quiz.service.dto.EventDto;
import by.prazdnikart.quiz.service.EventService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/events")
@RequiredArgsConstructor
public class EventController {

    private final EventService eventService;

    @GetMapping
    public List<EventDto> list() {
        return eventService.getUpcomingEvents();
    }

    @GetMapping("/{id}")
    public EventDto get(@PathVariable("id") Long id) {
        return eventService.getPublicEventDto(id);
    }
}

