package com.jobportal.hiresphere.email;

import lombok.RequiredArgsConstructor;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender javaMailSender;

    public void sendOTPEmail(String to, String otp){

        SimpleMailMessage OTP = new SimpleMailMessage();
        OTP.setTo(to);
        OTP.setSubject("Your HireSphere OTP");
        OTP.setText("Your OTP is: " + otp + "\nExpires in 5 minutes.");
        javaMailSender.send(OTP);
    }

    public void sendGreetingMessage(String to, String name){

        SimpleMailMessage greetingMessage = new SimpleMailMessage();
        greetingMessage.setTo(to);
        greetingMessage.setSubject("Welcome to HireSphere");
        greetingMessage.setText("Hi " + name + ", your account is verified. Start exploring jobs!");
        javaMailSender.send(greetingMessage);
    }
}
