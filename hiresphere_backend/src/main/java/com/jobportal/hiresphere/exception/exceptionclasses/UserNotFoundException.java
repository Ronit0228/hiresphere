package com.jobportal.hiresphere.exception.exceptionclasses;

public class UserNotFoundException extends RuntimeException {
    public UserNotFoundException(String message) {
        super(message);
    }
}
