package com.feynote.feynote.global.exception;

import com.feynote.feynote.security.upload.InvalidUploadFileException;
import org.junit.jupiter.api.Test;
import org.springframework.http.ProblemDetail;
import org.springframework.web.multipart.MaxUploadSizeExceededException;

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

}