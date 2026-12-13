package com.feynote.feynote.paper;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Paper {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 500)
    private String title;
    @Column(length = 1000)
    private String authors;
    private String link;
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    public Paper(String title, String authors, String link) {
        this.title = title;
        this.authors = authors;
        this.link = link;
        this.createdAt = LocalDateTime.now();
    }

    public void update(String title, String authors, String link) {
        this.title = title;
        this.authors = authors;
        this.link = link;
    }
}