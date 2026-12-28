package com.feynote.feynote.paper;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record PaperUpdateRequest (
        @NotBlank(message = "제목을 입력해 주세요.")
        @Size(max = 500, message = "제목은 500자까지 입력할 수 있습니다.") String title,
        @Size(max = 1000, message = "저자는 1000자까지 입력할 수 있습니다.") String authors,
        @Size(max = 255, message = "링크는 255자까지 입력할 수 있습니다.") String link
) {
}
