package com.feynote.feynote.security.upload;

import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockMultipartFile;

import java.nio.charset.StandardCharsets;

import static org.junit.jupiter.api.Assertions.*;


class UploadFileValidatorTest {
    @Test
    void PDF가_아니면_예외가_발생한다(){
        UploadFileValidator validator = new UploadFileValidator();
        MockMultipartFile notPdfFile = new MockMultipartFile("file","hello".getBytes(StandardCharsets.UTF_8));
        assertThrows(InvalidUploadFileException.class, () -> validator.validate(notPdfFile));
    }

    @Test
    void PDF가_맞으면_통과한다(){
        UploadFileValidator validator = new UploadFileValidator();
        MockMultipartFile pdfFile = new MockMultipartFile("file","%PDF-1.4".getBytes(StandardCharsets.UTF_8));
        assertDoesNotThrow(()-> validator.validate(pdfFile));
    }

    @Test
    void 빈_파일이면_예외가_발생한다(){
        UploadFileValidator validator = new UploadFileValidator();
        MockMultipartFile emptyFile = new MockMultipartFile("file","".getBytes(StandardCharsets.UTF_8));
        assertThrows(InvalidUploadFileException.class, () -> validator.validate(emptyFile));
    }

}