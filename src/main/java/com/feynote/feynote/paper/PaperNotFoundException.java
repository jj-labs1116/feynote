package com.feynote.feynote.paper;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.NOT_FOUND)
public class PaperNotFoundException extends RuntimeException {
    public PaperNotFoundException(Long id) {
        super("논문을 찾을 수 없습니다. id=" + id);
    }
}
