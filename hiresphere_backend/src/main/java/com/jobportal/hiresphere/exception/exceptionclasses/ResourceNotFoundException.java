package com.jobportal.hiresphere.exception.exceptionclasses;

public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String message) {
        super(message);
    }
}
