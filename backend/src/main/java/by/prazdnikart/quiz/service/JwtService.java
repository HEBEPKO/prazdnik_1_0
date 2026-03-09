package by.prazdnikart.quiz.service;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.time.Instant;
import java.util.Date;

@Service
public class JwtService {

    @Value("${app.jwt.secret}")
    private String secret;

    @Value("${app.jwt.user-expiration-seconds}")
    private long userExpirationSecs;

    @Value("${app.jwt.admin-expiration-seconds}")
    private long adminExpirationSecs;

    private Key key;

    @PostConstruct
    void init() {
        if (secret == null || secret.length() < 32) {
            throw new IllegalStateException("JWT_SECRET must be at least 32 characters");
        }
        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
    }

    public String generateUserToken(Long userId, String phone) {
        Instant now = Instant.now();
        return Jwts.builder()
                .setSubject("USER")
                .claim("userId", userId)
                .claim("phone", phone)
                .setIssuedAt(Date.from(now))
                .setExpiration(Date.from(now.plusSeconds(userExpirationSecs)))
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();
    }

    public String generateAdminToken(Long adminId, String username, String role) {
        Instant now = Instant.now();
        return Jwts.builder()
                .setSubject("ADMIN")
                .claim("adminId", adminId)
                .claim("username", username)
                .claim("role", role)
                .setIssuedAt(Date.from(now))
                .setExpiration(Date.from(now.plusSeconds(adminExpirationSecs)))
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();
    }

    public Jws<Claims> parseToken(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(key)
                .build()
                .parseClaimsJws(token);
    }

    public boolean isUserToken(Claims claims) {
        return "USER".equals(claims.getSubject());
    }

    public boolean isAdminToken(Claims claims) {
        return "ADMIN".equals(claims.getSubject());
    }
}

