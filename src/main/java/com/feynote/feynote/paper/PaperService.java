package com.feynote.feynote.paper;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class PaperService {

    private final PaperRepository paperRepository;

    @Transactional
    public Long create(PaperCreateRequest request) {
        Paper paper = new Paper(request.title(), request.authors(), request.link());
        Paper saved = paperRepository.save(paper);
        return saved.getId();
    }
}
