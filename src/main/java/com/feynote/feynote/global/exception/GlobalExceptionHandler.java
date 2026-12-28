package com.feynote.feynote.global.exception;

import com.feynote.feynote.paper.PaperNotFoundException;
import com.feynote.feynote.security.upload.InvalidUploadFileException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.multipart.MaxUploadSizeExceededException;

@RestControllerAdvice //"이 클래스는 예외를 받는 창구야. 컨트롤러 쪽에서 터진 예외는 여기로 보내 줘"
public class GlobalExceptionHandler {
    @ExceptionHandler(InvalidUploadFileException.class)
    public ProblemDetail handleInvalidUploadFile(InvalidUploadFileException e){
        return ProblemDetail.forStatusAndDetail(HttpStatus.BAD_REQUEST, e.getMessage());
    }

    @ExceptionHandler(MaxUploadSizeExceededException.class)
    public ProblemDetail handleMaxUploadSizeExceeded(MaxUploadSizeExceededException e){
        return ProblemDetail.forStatusAndDetail(HttpStatus.CONTENT_TOO_LARGE, "파일 크기는 50MB를 넘을 수 없습니다.");
    }

    @ExceptionHandler(PaperNotFoundException.class)
    public ProblemDetail handlePaperNotFound(PaperNotFoundException e){
        return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, e.getMessage());
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ProblemDetail handleInvalidRequest(MethodArgumentNotValidException e){
        FieldError fieldError = e.getBindingResult().getFieldError();

        String message = "입력한 내용을 확인해 주세요.";
        if (fieldError != null) {
            message = fieldError.getDefaultMessage();
        }

        return ProblemDetail.forStatusAndDetail(HttpStatus.BAD_REQUEST, message);
    }
}
