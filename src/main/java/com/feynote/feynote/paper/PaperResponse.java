package com.feynote.feynote.paper;

import java.time.LocalDateTime;

public record PaperResponse(
        Long id,
        String title,
        String authors,
        String link,
        LocalDateTime createdAt
) {
    public static PaperResponse from(Paper paper) {
        return new PaperResponse(
                paper.getId(),
                paper.getTitle(),
                paper.getAuthors(),
                paper.getLink(),
                paper.getCreatedAt()
        );
    }
}
