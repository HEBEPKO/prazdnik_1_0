package by.prazdnikart.quiz.config;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.env.EnvironmentPostProcessor;
import org.springframework.core.env.ConfigurableEnvironment;
import org.springframework.core.env.MapPropertySource;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;

/**
 * Загружает .env из корня проекта (родительская папка backend) или текущей директории.
 * Позволяет использовать TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID и др. без ручного экспорта.
 */
public class DotEnvLoader implements EnvironmentPostProcessor {

    private static final Pattern ENV_LINE = Pattern.compile("^\\s*([^#][^=]+)=(.*)$");

    @Override
    public void postProcessEnvironment(ConfigurableEnvironment environment, SpringApplication application) {
        Path envPath = findEnvFile();
        if (envPath == null || !Files.isRegularFile(envPath)) return;

        try {
            List<String> lines = Files.readAllLines(envPath);
            Map<String, Object> props = new HashMap<>();
            for (String line : lines) {
                var m = ENV_LINE.matcher(line);
                if (m.matches()) {
                    String key = m.group(1).trim();
                    String val = m.group(2).trim().replaceAll("^[\"']|[\"']$", "");
                    props.put(key, val);
                }
            }
            if (!props.isEmpty()) {
                environment.getPropertySources().addFirst(new MapPropertySource("dotenv", props));
            }
        } catch (IOException e) {
            // игнорируем
        }
    }

    private Path findEnvFile() {
        Path cwd = Paths.get("").toAbsolutePath();
        Path envInCwd = cwd.resolve(".env");
        if (Files.exists(envInCwd)) return envInCwd;
        Path envInParent = cwd.getParent().resolve(".env");
        return Files.exists(envInParent) ? envInParent : null;
    }
}
