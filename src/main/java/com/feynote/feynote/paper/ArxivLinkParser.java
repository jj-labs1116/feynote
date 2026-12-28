package com.feynote.feynote.paper;

import java.net.URI;

public class ArxivLinkParser {

    public static String extractId(String link) {
        // ① 호스트가 arxiv.org가 아니면 거절
        String host = URI.create(link).getHost();
        if (!"arxiv.org".equals(host)) {
            throw new InvalidArxivLinkException("arXiv 링크만 등록할 수 있습니다.");
        }

        // ② 마지막 / 다음 글자부터 끝까지
        String id = link.substring(link.lastIndexOf("/") + ( 1 ));

        // ③ v가 있으면 v 앞까지만
        int v = id.indexOf("v");
        if(v != -1) {
            id = id.substring(0, v);
        }

        if (!id.matches("\\d{4}\\.\\d{4,5}")) {
            throw new InvalidArxivLinkException("논문 번호가 있는 arXiv 링크를 넣어주세요.");
        }

        return id;
    }
}
