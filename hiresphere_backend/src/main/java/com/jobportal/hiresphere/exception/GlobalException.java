package com.jobportal.hiresphere.exception;

import com.jobportal.hiresphere.exception.exceptionclasses.*;
import com.jobportal.hiresphere.exception.response.ExceptionResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;

@RestControllerAdvice
public class GlobalException {

    @ExceptionHandler(UserNotFoundException.class)
    public ResponseEntity<ExceptionResponse> userNotFoundException(UserNotFoundException ex){
        ExceptionResponse response = new ExceptionResponse(
                ex.getMessage(),
                "USER_NOT_FOUND",
                LocalDateTime.now()
        );

        return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(UserAlreadyExistException.class)
    public ResponseEntity<ExceptionResponse> userAlreadyExistException(UserAlreadyExistException ex){
        ExceptionResponse response = new ExceptionResponse(
                ex.getMessage(),
                "USER_ALREADY_EXISTS",
                LocalDateTime.now()
        );

        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(RefreshTokenNotFoundException.class)
    public ResponseEntity<ExceptionResponse> refreshTokenNotFoundException(RefreshTokenNotFoundException ex){
        ExceptionResponse response = new ExceptionResponse(
                ex.getMessage(),
                "REFRESH_TOKEN_NOT_FOUND",
                LocalDateTime.now()
        );

        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(RefreshTokenExpiredException.class)
    public ResponseEntity<ExceptionResponse> refreshTokenExpiredException(RefreshTokenExpiredException ex){
        ExceptionResponse response = new ExceptionResponse(
                ex.getMessage(),
                "REFRESH_TOKEN_EXPIRED",
                LocalDateTime.now()
        );

        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(UserFromDifferentAuthProviderException.class)
    public ResponseEntity<ExceptionResponse> userFromDifferentAuthProviderException(UserFromDifferentAuthProviderException ex){
        ExceptionResponse response = new ExceptionResponse(
                ex.getMessage(),
                "USER_FROM_DIFFERENT_AUTH",
                LocalDateTime.now()
        );

        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(InvalidOtpException.class)
    public ResponseEntity<ExceptionResponse> invalidOtpException(InvalidOtpException ex){
        ExceptionResponse response = new ExceptionResponse(
                ex.getMessage(),
                "INVALID_OTP",
                LocalDateTime.now()
        );

        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(UserNotVerifiedException.class)
    public ResponseEntity<ExceptionResponse> userNotVerifiedException(UserNotVerifiedException ex){
        ExceptionResponse response = new ExceptionResponse(
                ex.getMessage(),
                "USER_NOT_VERIFIED",
                LocalDateTime.now()
        );

        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(EmailNotProvidedByOAuthProviderException.class)
    public ResponseEntity<ExceptionResponse> emailNotProvidedByOAuthProviderException(EmailNotProvidedByOAuthProviderException ex){
        ExceptionResponse response = new ExceptionResponse(
                ex.getMessage(),
                "EMAIL_NOT_PROVIDE_BY_OAUTH",
                LocalDateTime.now()
        );

        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ExceptionResponse> resourceNotFoundException(ResourceNotFoundException ex){
        ExceptionResponse response = new ExceptionResponse(
                ex.getMessage(),
                "RESOURCE_NOT_FOUND",
                LocalDateTime.now()
        );

        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(DuplicateApplicationException.class)
    public ResponseEntity<ExceptionResponse> duplicateApplicationException(DuplicateApplicationException ex){
        ExceptionResponse response = new ExceptionResponse(
                ex.getMessage(),
                "DUPLICATE_APPLICATION",
                LocalDateTime.now()
        );

        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }
}
