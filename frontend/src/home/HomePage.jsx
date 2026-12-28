import UploadBox from '../upload/UploadBox.jsx'

/** 첫 화면: PDF 올리기. (올린 논문 목록은 왼쪽 사이드탭에 있다) */
export default function HomePage({ uploading, onUpload, onError }) {
  return (
    <div className="home">
      <section className="hero">
        <h1>읽고 싶은 논문을 올려 주세요</h1>
        <p className="hero-sub">AI가 질문하고, 내가 답하면서 내 말로 요약을 완성합니다.</p>
        <UploadBox uploading={uploading} onSelect={onUpload} onError={onError} />
      </section>
    </div>
  )
}
