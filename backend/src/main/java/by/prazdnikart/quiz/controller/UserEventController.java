package by.prazdnikart.quiz.controller;

import by.prazdnikart.quiz.dto.RegistrationDto;
import by.prazdnikart.quiz.entity.Event;
import by.prazdnikart.quiz.entity.User;
import by.prazdnikart.quiz.repository.UserRepository;
import by.prazdnikart.quiz.service.EventService;
import by.prazdnikart.quiz.service.RegistrationService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class UserEventController {

    private final EventService eventService;
    private final RegistrationService registrationService;
    private final UserRepository userRepository;

    private User getCurrentUser(Authentication auth) {
        String phone = (String) auth.getPrincipal();
        return userRepository.findByPhoneNumber(phone).orElseThrow();
    }

    @PostMapping("/api/events/{id}/register")
    @Transactional(readOnly = true)
    public RegistrationDto register(@PathVariable("id") Long id, Authentication auth) {
        User user = getCurrentUser(auth);
        Event event = eventService.getEventOrThrow(id);
        return registrationService.register(user, event);
    }

    @PostMapping("/api/events/{id}/cancel")
    @Transactional(readOnly = true)
    public RegistrationDto cancel(@PathVariable("id") Long id, Authentication auth) {
        User user = getCurrentUser(auth);
        Event event = eventService.getEventOrThrow(id);
        return registrationService.cancel(user, event);
    }

    @GetMapping("/api/user/registrations")
    @Transactional(readOnly = true)
    public List<RegistrationDto> myRegistrations(Authentication auth) {
        User user = getCurrentUser(auth);
        return registrationService.getUserRegistrations(user);
    }
}

