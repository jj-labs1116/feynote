package com.feynote.feynote.security.upload;

import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;

@Component //이해하기
public class UploadFileValidator { //클래스 : 업로드 파일 검사기(검증기)
    private static final byte[] PDF_SIGNATURE = "%PDF-".getBytes(StandardCharsets.US_ASCII);
    private final int maxPages;

    public UploadFileValidator(@Value("${feynote.upload.max-pages}") int maxPages){
        this.maxPages = maxPages;
    }

    public void validate(MultipartFile file){ // 메서드 : 검증해라
        if (file.isEmpty()){
            throw new InvalidUploadFileException("빈 파일은 업로드할 수 없습니다.");
        }
        try (InputStream fileStream = file.getInputStream()){
            byte[] signature = fileStream.readNBytes(PDF_SIGNATURE.length);
            if (!Arrays.equals(signature, PDF_SIGNATURE)){
                throw new InvalidUploadFileException("PDF 파일만 업로드할 수 있습니다.");
            }
        } catch (IOException e) {
            throw new InvalidUploadFileException("파일을 읽을 수 없습니다. 다시 업로드해 주세요.");
        }
        try(PDDocument document = Loader.loadPDF(file.getBytes())){
            if (document.getNumberOfPages() >maxPages) {
                throw new InvalidUploadFileException("PDF는 " + maxPages + "쪽까지 업로드할 수 있습니다.");
            }
        }catch (IOException e){
            throw new InvalidUploadFileException("PDF 파일을 열 수 없습니다. 파일이 손상되었는지 확인해 주세요.");
        }
    }
}