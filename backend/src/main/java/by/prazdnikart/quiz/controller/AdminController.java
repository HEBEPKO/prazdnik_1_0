package by.prazdnikart.quiz.controller;

import by.prazdnikart.quiz.service.dto.EventCreateUpdateRequest;
import by.prazdnikart.quiz.service.dto.EventDto;
import by.prazdnikart.quiz.service.dto.RegistrationDto;
import by.prazdnikart.quiz.entity.Event;
import by.prazdnikart.quiz.exception.ConflictException;
import by.prazdnikart.quiz.service.EventService;
import by.prazdnikart.quiz.service.FileStorageService;
import by.prazdnikart.quiz.service.RegistrationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final EventService eventService;
    private final FileStorageService fileStorageService;
    private final RegistrationService registrationService;

    @GetMapping("/events")
    public List<EventDto> listEvents() {
        return eventService.getAllEventsForAdmin();
    }

    @GetMapping("/events/{id}")
    public EventDto getEvent(@PathVariable("id") Long id) {
        return eventService.toDto(eventService.getEventOrThrow(id));
    }

    @PostMapping(value = "/events", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public EventDto createEvent(@Valid @RequestPart("data") EventCreateUpdateRequest req,
                                @RequestPart(value = "image", required = false) MultipartFile image) {
        String imageUrl = fileStorageService.saveImage(image);
        return eventService.createEvent(req, imageUrl);
    }

    @PutMapping(value = "/events/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public EventDto updateEvent(@PathVariable("id") Long id,
                                @Valid @RequestPart("data") EventCreateUpdateRequest req,
                                @RequestPart(value = "image", required = false) MultipartFile image) {
        String imageUrl = fileStorageService.saveImage(image);
        return eventService.updateEvent(id, req, imageUrl);
    }

    @DeleteMapping("/events/{id}")
    public Map<String, String> deleteEvent(@PathVariable("id") Long id) {
        Event event = eventService.getEventOrThrow(id);
        long activeCount = registrationService.countActiveRegistrations(event);
        if (activeCount > 0) {
            throw new ConflictException("Нельзя удалить событие: есть активные регистрации");
        }
        eventService.softDelete(id);
        return Map.of("status", "deleted");
    }

    @GetMapping("/events/{id}/registrations")
    @Transactional(readOnly = true)
    public List<RegistrationDto> eventRegistrations(@PathVariable("id") Long id) {
        Event event = eventService.getEventOrThrow(id);
        return registrationService.getRegistrationsForEvent(event);
    }
}

