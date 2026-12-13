package com.feynote.feynote.paper;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/papers")
@RequiredArgsConstructor
public class PaperController {

    private final PaperService paperService;

    @PostMapping
    public ResponseEntity<Long> create(@Valid @RequestBody PaperCreateRequest request) {
        Long id = paperService.create(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(id);
    }

    @GetMapping
    public List<PaperResponse> findAll() {
        return paperService.findAll();
    }

    @GetMapping("/{id}")
    public PaperResponse findById(@PathVariable Long id) {
        return paperService.findById(id);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteById(@PathVariable Long id) {
        paperService.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}")
    public PaperResponse update(@PathVariable Long id, @Valid @RequestBody PaperUpdateRequest request) {
        return paperService.update(id, request);
    }
}