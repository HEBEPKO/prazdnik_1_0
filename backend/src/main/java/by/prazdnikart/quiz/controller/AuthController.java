package by.prazdnikart.quiz.controller;

import by.prazdnikart.quiz.dto.SendCodeRequest;
import by.prazdnikart.quiz.dto.UserAuthResponse;
import by.prazdnikart.quiz.dto.VerifyCodeRequest;
import by.prazdnikart.quiz.entity.User;
import by.prazdnikart.quiz.exception.BadRequestException;
import by.prazdnikart.quiz.service.JwtService;
import by.prazdnikart.quiz.service.SmsService;
import by.prazdnikart.quiz.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final SmsService smsService;
    private final UserService userService;
    private final JwtService jwtService;

    @PostMapping("/send-code")
    public void sendCode(@Valid @RequestBody SendCodeRequest req) {
        smsService.generateAndSendCode(req.getPhoneNumber());
    }

    @PostMapping("/verify-code")
    public UserAuthResponse verifyCode(@Valid @RequestBody VerifyCodeRequest req) {
        boolean ok = smsService.verifyCode(req.getPhoneNumber(), req.getCode());
        if (!ok) {
            throw new BadRequestException("Неверный или просроченный код");
        }
        User user = userService.findOrCreateByPhone(req.getPhoneNumber(), req.getName());
        String token = jwtService.generateUserToken(user.getId(), user.getPhoneNumber());
        return new UserAuthResponse(token, user.getId(), user.getPhoneNumber(), user.getName());
    }
}

