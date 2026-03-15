package by.prazdnikart.quiz.service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jws;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@ActiveProfiles("test")
class JwtServiceTest {

    @Autowired
    private JwtService jwtService;

    @Test
    void generateAdminToken_parseToken_returnsValidClaims() {
        String token = jwtService.generateAdminToken(1L, "admin", "ADMIN");
        assertThat(token).isNotBlank();

        Jws<Claims> parsed = jwtService.parseToken(token);
        assertThat(jwtService.isAdminToken(parsed.getBody())).isTrue();
        assertThat(jwtService.isUserToken(parsed.getBody())).isFalse();
        assertThat(parsed.getBody().get("adminId", Long.class)).isEqualTo(1L);
        assertThat(parsed.getBody().get("username", String.class)).isEqualTo("admin");
    }

    @Test
    void generateUserToken_parseToken_returnsValidClaims() {
        String token = jwtService.generateUserToken(100L, "+375291234567");
        assertThat(token).isNotBlank();

        Jws<Claims> parsed = jwtService.parseToken(token);
        assertThat(jwtService.isUserToken(parsed.getBody())).isTrue();
        assertThat(jwtService.isAdminToken(parsed.getBody())).isFalse();
        assertThat(parsed.getBody().get("userId", Long.class)).isEqualTo(100L);
    }
}
