package com.feynote.feynote.paper;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class ArxivLinkParserTest {

    @ParameterizedTest
    @DisplayName("arXiv 링크에서 논문 번호만 뽑는다")
    @ValueSource(strings = {
            "https://arxiv.org/abs/1706.03762",
            "https://arxiv.org/pdf/1706.03762",
            "https://arxiv.org/html/1706.03762v7"
    })
    void extractsId(String link) {
        assertThat(ArxivLinkParser.extractId(link)).isEqualTo("1706.03762");
    }

    @ParameterizedTest
    @DisplayName("arXiv가 아닌 링크는 거절한다")
    @ValueSource(strings = {
            "https://google.com/abs/1706.03762",
            "https://google.com/arxiv.org/1706.03762",
            "https://arxiv.org.evil.com/abs/1706.03762"
    })
    void rejectsOtherHosts(String link) {
        assertThatThrownBy(() -> ArxivLinkParser.extractId(link))
                .isInstanceOf(InvalidArxivLinkException.class);
    }

    @ParameterizedTest
    @DisplayName("논문 번호가 없는 arXiv 링크는 거절한다")
    @ValueSource(strings = {
            "https://arxiv.org/",
            "https://arxiv.org/list/cs.AI/recent"
    })
    void rejectsLinksWithoutId(String link) {
        assertThatThrownBy(() -> ArxivLinkParser.extractId(link))
                .isInstanceOf(InvalidArxivLinkException.class);
    }
}
