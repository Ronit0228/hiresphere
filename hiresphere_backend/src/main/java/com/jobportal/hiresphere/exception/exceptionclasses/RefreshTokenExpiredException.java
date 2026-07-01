package com.jobportal.hiresphere.exception.exceptionclasses;

public class RefreshTokenExpiredException extends RuntimeException {
    public RefreshTokenExpiredException(String message) {
        super(message);
    }
}
