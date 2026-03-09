package by.prazdnikart.quiz.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Map;
import java.util.Random;
import java.util.concurrent.ConcurrentHashMap;

@Service
@Slf4j
public class SmsService {

    private final Random random = new Random();

    @Value("${app.sms.code-ttl-seconds}")
    private long ttlSeconds;

    private final Map<String, CodeEntry> codes = new ConcurrentHashMap<>();

    public void generateAndSendCode(String phone) {
        cleanup();
        String code = String.format("%06d", random.nextInt(1_000_000));
        codes.put(phone, new CodeEntry(code, Instant.now().plusSeconds(ttlSeconds)));
        log.info("SMS code for {}: {}", phone, code);
    }

    public boolean verifyCode(String phone, String code) {
        cleanup();
        CodeEntry entry = codes.get(phone);
        if (entry == null) return false;
        if (Instant.now().isAfter(entry.expiresAt())) {
            codes.remove(phone);
            return false;
        }
        boolean ok = entry.code().equals(code);
        if (ok) {
            codes.remove(phone);
        }
        return ok;
    }

    private void cleanup() {
        Instant now = Instant.now();
        codes.entrySet().removeIf(e -> now.isAfter(e.getValue().expiresAt()));
    }

    private record CodeEntry(String code, Instant expiresAt) {}
}

