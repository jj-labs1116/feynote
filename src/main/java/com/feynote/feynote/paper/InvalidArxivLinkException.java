package com.feynote.feynote.paper;

public class InvalidArxivLinkException extends RuntimeException {
    public InvalidArxivLinkException(String message) {
        super(message);
    }
}