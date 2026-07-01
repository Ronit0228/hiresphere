package com.jobportal.hiresphere.exception.exceptionclasses;

public class UserAlreadyExistException extends RuntimeException {
    public UserAlreadyExistException(String message) {
        super(message);
    }
}
