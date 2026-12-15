package com.feynote.feynote.security.upload;

import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.PDPage;
import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockMultipartFile;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;

import static org.junit.jupiter.api.Assertions.*;


class UploadFileValidatorTest {
    @Test
    void PDF가_아니면_예외가_발생한다(){
        UploadFileValidator validator = new UploadFileValidator(100);
        MockMultipartFile notPdfFile = new MockMultipartFile("file","hello".getBytes(StandardCharsets.UTF_8));
        assertThrows(InvalidUploadFileException.class, () -> validator.validate(notPdfFile));
    }

    @Test
    void PDF가_맞으면_통과한다() throws IOException{
        UploadFileValidator validator = new UploadFileValidator(100);
        MockMultipartFile pdfFile = new MockMultipartFile("file",createPdf(1));
        assertDoesNotThrow(()-> validator.validate(pdfFile));
    }

    @Test
    void 빈_파일이면_예외가_발생한다(){
        UploadFileValidator validator = new UploadFileValidator(100);
        MockMultipartFile emptyFile = new MockMultipartFile("file","".getBytes(StandardCharsets.UTF_8));
        InvalidUploadFileException exception = assertThrows(InvalidUploadFileException.class, () -> validator.validate(emptyFile));
        assertEquals("빈 파일은 업로드할 수 없습니다.", exception.getMessage());
    }

    @Test
    void 쪽수_상한을_넘으면_예외가_발생한다()throws IOException{
        UploadFileValidator validator = new UploadFileValidator(3);
        MockMultipartFile pdfFile = new MockMultipartFile("file",createPdf(4));
        InvalidUploadFileException exception = assertThrows(InvalidUploadFileException.class, () -> validator.validate(pdfFile));
        assertEquals("PDF는 3쪽까지 업로드할 수 있습니다.", exception.getMessage());
    }

    @Test
    void 쪽수_상한과_같으면_통과한다()throws IOException{
        UploadFileValidator validator = new UploadFileValidator(3);
        MockMultipartFile pdfFile = new MockMultipartFile("file",createPdf(3));
        assertDoesNotThrow(() -> validator.validate(pdfFile));
    }

    @Test
    void PDF_형식이_아니면_예외가_발생한다(){
        UploadFileValidator validator = new UploadFileValidator(100);
        MockMultipartFile fakePdfFile = new MockMultipartFile("file","%PDF-hello".getBytes(StandardCharsets.UTF_8));
        InvalidUploadFileException exception = assertThrows(InvalidUploadFileException.class, () -> validator.validate(fakePdfFile));
        assertEquals("PDF 파일을 열 수 없습니다. 파일이 손상되었는지 확인해 주세요.",exception.getMessage());
    }

    @Test
    void 파일을_읽을_수_없으면_예외가_발생한다(){
        UploadFileValidator validator = new UploadFileValidator(100);
        MockMultipartFile brokenFile = new MockMultipartFile("file", "hello".getBytes(StandardCharsets.UTF_8)){
            @Override
            public InputStream getInputStream() throws IOException{
                throw new IOException("읽기 실패");
            }
        };
        InvalidUploadFileException exception = assertThrows(InvalidUploadFileException.class, () -> validator.validate(brokenFile));
        assertEquals("파일을 읽을 수 없습니다. 다시 업로드해 주세요.",exception.getMessage());
    }

    private byte[] createPdf(int pageCount) throws IOException{
        try (PDDocument document = new PDDocument();
             ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            for (int i = 0; i < pageCount; i++){
                document.addPage(new PDPage());
            }
            document.save(out);
            return out.toByteArray();
        }
    }

}