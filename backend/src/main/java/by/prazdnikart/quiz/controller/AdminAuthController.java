package by.prazdnikart.quiz.controller;

import by.prazdnikart.quiz.service.dto.AdminAuthResponse;
import by.prazdnikart.quiz.service.dto.AdminLoginRequest;
import by.prazdnikart.quiz.entity.Admin;
import by.prazdnikart.quiz.exception.BadRequestException;
import by.prazdnikart.quiz.repository.AdminRepository;
import by.prazdnikart.quiz.service.JwtService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminAuthController {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    @PostMapping("/login")
    public AdminAuthResponse login(@Valid @RequestBody AdminLoginRequest req) {
        Admin admin = adminRepository.findByUsername(req.getUsername())
                .orElseThrow(() -> new BadRequestException("Неверный логин или пароль"));
        if (!passwordEncoder.matches(req.getPassword(), admin.getPasswordHash())) {
            throw new BadRequestException("Неверный логин или пароль");
        }
        String token = jwtService.generateAdminToken(admin.getId(), admin.getUsername(), admin.getRole());
        return new AdminAuthResponse(token, admin.getId(), admin.getUsername(), admin.getRole());
    }
}

