package com.jobportal.hiresphere.exception.exceptionclasses;

public class UserFromDifferentAuthProviderException extends RuntimeException {
    public UserFromDifferentAuthProviderException(String message) {
        super(message);
    }
}
