package by.prazdnikart.quiz.controller;

import by.prazdnikart.quiz.entity.Admin;
import by.prazdnikart.quiz.repository.AdminRepository;
import by.prazdnikart.quiz.service.JwtService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Optional;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc(addFilters = false)
@ActiveProfiles("test")
class AdminAuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private AdminRepository adminRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtService jwtService;

    @Test
    void login_validCredentials_returnsToken() throws Exception {
        Admin admin = Admin.builder()
                .id(1L)
                .username("admin")
                .passwordHash(passwordEncoder.encode("admin123"))
                .role("ADMIN")
                .build();
        when(adminRepository.findByUsername("admin")).thenReturn(Optional.of(admin));

        String body = """
                {"username":"admin","password":"admin123"}
                """;

        mockMvc.perform(post("/api/admin/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").exists())
                .andExpect(jsonPath("$.username").value("admin"))
                .andExpect(jsonPath("$.adminId").value(1));
    }

    @Test
    void login_invalidUsername_returns400() throws Exception {
        when(adminRepository.findByUsername("wrong")).thenReturn(Optional.empty());

        String body = """
                {"username":"wrong","password":"admin123"}
                """;

        mockMvc.perform(post("/api/admin/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest());
    }

    @Test
    void login_invalidPassword_returns400() throws Exception {
        Admin admin = Admin.builder()
                .id(1L)
                .username("admin")
                .passwordHash(passwordEncoder.encode("correct"))
                .role("ADMIN")
                .build();
        when(adminRepository.findByUsername("admin")).thenReturn(Optional.of(admin));

        String body = """
                {"username":"admin","password":"wrong"}
                """;

        mockMvc.perform(post("/api/admin/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest());
    }
}
