package com.feynote.feynote.paper;

public class PaperNotFoundException extends RuntimeException {
    public PaperNotFoundException(Long id) {
        super("논문을 찾을 수 없습니다. id=" + id);
    }
}
