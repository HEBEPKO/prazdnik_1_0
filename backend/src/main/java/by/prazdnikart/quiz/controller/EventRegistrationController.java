package by.prazdnikart.quiz.controller;

import by.prazdnikart.quiz.service.dto.RegisterEventRequest;
import by.prazdnikart.quiz.service.dto.RegistrationDto;
import by.prazdnikart.quiz.service.EventService;
import by.prazdnikart.quiz.service.RegistrationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class EventRegistrationController {

    private final EventService eventService;
    private final RegistrationService registrationService;

    @PostMapping("/api/events/{id}/register")
    public RegistrationDto register(@PathVariable("id") Long id, @Valid @RequestBody RegisterEventRequest request) {
        var event = eventService.getEventOrThrow(id);
        return registrationService.register(event, request);
    }

    @GetMapping("/api/registrations")
    public List<RegistrationDto> getByPhone(@RequestParam("phone") String phone) {
        return registrationService.getRegistrationsByPhone(phone);
    }

    @GetMapping("/api/tickets/{ticketId}")
    public RegistrationDto getTicket(@PathVariable("ticketId") String ticketId) {
        return registrationService.getTicketByTicketId(ticketId);
    }
}
