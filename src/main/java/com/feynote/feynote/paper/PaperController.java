package com.feynote.feynote.paper;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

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


}
