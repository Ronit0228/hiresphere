package com.jobportal.hiresphere.email;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.util.Random;
import java.util.concurrent.TimeUnit;

@Service
@RequiredArgsConstructor
@Slf4j
public class OTPService {

    private final RedisTemplate<String, String> redisTemplate;

    private static final long OTP_TTL_MINUTES = 5;
    private static final String OTP_PREFIX = "otp:";

    public String generateAndStoreOtp(String email){

        String otp = String.valueOf(100000 + new Random().nextInt(900000));
        redisTemplate.opsForValue().set(
                OTP_PREFIX + email,
                otp,
                OTP_TTL_MINUTES,
                TimeUnit.MINUTES
        );

        log.error(otp);

        return otp;
    }

    public boolean verifyOtp(String email, String inputOtp){
        String stored = redisTemplate.opsForValue().get(OTP_PREFIX + email);
        return stored != null && stored.equals(inputOtp);
    }

    public void deleteOtp(String email) {
        redisTemplate.delete(OTP_PREFIX + email);
    }
}
