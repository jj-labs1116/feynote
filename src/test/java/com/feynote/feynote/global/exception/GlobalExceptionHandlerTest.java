package com.feynote.feynote.global.exception;

import com.feynote.feynote.paper.PaperNotFoundException;
import com.feynote.feynote.security.upload.InvalidUploadFileException;
import org.junit.jupiter.api.Test;
import org.springframework.http.ProblemDetail;
import org.springframework.validation.BeanPropertyBindingResult;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.multipart.MaxUploadSizeExceededException;
import org.springframework.validation.BindingResult;


import static org.junit.jupiter.api.Assertions.*;

class GlobalExceptionHandlerTest {
    @Test
    void 잘못된_파일을_업로드하면_상태코드400(){
        GlobalExceptionHandler handler = new GlobalExceptionHandler();
        InvalidUploadFileException exception = new InvalidUploadFileException("PDF 파일만 업로드할 수 있습니다.");
        ProblemDetail response = handler.handleInvalidUploadFile(exception);
        assertEquals(400,response.getStatus());
        assertEquals("PDF 파일만 업로드할 수 있습니다.", response.getDetail());
    }

    @Test
    void 파일이_너무_크면_상태코드413(){
        GlobalExceptionHandler handler = new GlobalExceptionHandler();
        MaxUploadSizeExceededException exception = new MaxUploadSizeExceededException(50 * 1024 * 1024);
        ProblemDetail response = handler.handleMaxUploadSizeExceeded(exception);
        assertEquals(413, response.getStatus());
        assertEquals("파일 크기는 50MB를 넘을 수 없습니다.",response.getDetail());
    }

    @Test
    void 없는_논문을_찾으면_상태코드404(){
        GlobalExceptionHandler handler = new GlobalExceptionHandler();
        PaperNotFoundException exception = new PaperNotFoundException(1L);
        ProblemDetail response = handler.handlePaperNotFound(exception);
        assertEquals(404, response.getStatus());
        assertEquals("논문을 찾을 수 없습니다. id=1", response.getDetail());
    }

    @Test
    void 입력값이_잘못되면_상태코드400(){
        GlobalExceptionHandler handler = new GlobalExceptionHandler();

        //빈 검사 결과묶음
        BindingResult bindingResult = new BeanPropertyBindingResult(null, "paperCreateRequest");

        //실패한 칸: "title 칸이 이 문구로 실패했다"
        bindingResult.addError(new FieldError("paperCreateRequest", "title", "제목을 입력해 주세요."));

        //예외 만들기
        MethodArgumentNotValidException exception = new MethodArgumentNotValidException(null, bindingResult);

        ProblemDetail response = handler.handleInvalidRequest(exception);
        assertEquals(400, response.getStatus());
        assertEquals("제목을 입력해 주세요.", response.getDetail());
    }

    @Test
    void 실패한_칸이_없으면_기본_문구(){
        GlobalExceptionHandler handler = new GlobalExceptionHandler();

        //빈 검사 결과묶음 (실패한 칸을 넣지 않음)
        BindingResult bindingResult = new BeanPropertyBindingResult(null, "paperCreateRequest");

        //예외 만들기
        MethodArgumentNotValidException exception = new MethodArgumentNotValidException(null, bindingResult);

        ProblemDetail response = handler.handleInvalidRequest(exception);
        assertEquals(400, response.getStatus());
        assertEquals("입력한 내용을 확인해 주세요.", response.getDetail());
    }

}