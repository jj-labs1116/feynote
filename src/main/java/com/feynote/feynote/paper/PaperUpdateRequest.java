package com.feynote.feynote.paper;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record PaperUpdateRequest (
        @NotBlank
        @Size(max = 500) String title,
        @Size(max = 1000) String authors,
        @Size(max = 255) String link
) {
}
