package by.prazdnikart.quiz.service;

import by.prazdnikart.quiz.entity.Admin;
import by.prazdnikart.quiz.repository.AdminRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@Order(1)
@RequiredArgsConstructor
@Slf4j
public class AdminSeeder implements CommandLineRunner {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin.seed-enabled:true}")
    private boolean seedEnabled;

    @Value("${app.admin.username:admin}")
    private String username;

    @Value("${app.admin.password:admin123}")
    private String password;

    @Override
    public void run(String... args) {
        if (!seedEnabled) return;
        if (adminRepository.existsByUsername(username)) return;

        Admin admin = Admin.builder()
                .username(username)
                .passwordHash(passwordEncoder.encode(password))
                .role("ADMIN")
                .build();

        adminRepository.save(admin);
        log.warn("Seeded admin user '{}' (change password via env ADMIN_PASSWORD)", username);
    }
}

