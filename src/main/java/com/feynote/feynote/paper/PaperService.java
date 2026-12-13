package com.feynote.feynote.paper;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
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

    @Transactional(readOnly = true)
    public PaperResponse findById(Long id) {
        Paper paper = paperRepository.findById(id)
                .orElseThrow(() -> new PaperNotFoundException(id));
        return PaperResponse.from(paper);
    }

    @Transactional
    public void deleteById(Long id) {
        Paper paper = paperRepository.findById(id)
                .orElseThrow(() -> new PaperNotFoundException(id));
        paperRepository.delete(paper);
    }

    @Transactional
    public PaperResponse update(Long id, PaperUpdateRequest request) {
        Paper paper = paperRepository.findById(id)
                .orElseThrow(() -> new PaperNotFoundException(id));
        paper.update(request.title(), request.authors(), request.link());
        return PaperResponse.from(paper);
    }
}