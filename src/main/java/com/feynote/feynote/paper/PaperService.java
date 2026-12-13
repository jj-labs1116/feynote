package com.feynote.feynote.paper;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;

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

    @Transactional(readOnly = true)
    public List<PaperResponse> findAll() {
        return
                paperRepository.findAll(Sort.by(Sort.Direction.DESC,"createdAt"))
                        .stream()
                        .map(PaperResponse::from)
                        .toList();
    }
}