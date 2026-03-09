package by.prazdnikart.quiz.service;

import by.prazdnikart.quiz.entity.User;
import by.prazdnikart.quiz.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    @Transactional
    public User findOrCreateByPhone(String phone, String name) {
        return userRepository.findByPhoneNumber(phone)
                .map(existing -> {
                    if (name != null && !name.isBlank() && (existing.getName() == null || existing.getName().isBlank())) {
                        existing.setName(name);
                    }
                    return existing;
                })
                .orElseGet(() -> userRepository.save(
                        User.builder()
                                .phoneNumber(phone)
                                .name(name)
                                .build()
                ));
    }
}

