package com.feynote.feynote.security.upload;

// extends RuntimeException의 역할은 무엇인가? 이 기능은 왜 있는지?
public class InvalidUploadFileException extends RuntimeException {
    public InvalidUploadFileException(String message){
        super(message);
    }
}
