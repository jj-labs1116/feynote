import PaperItem from './PaperItem.jsx'

/** 내 논문 목록. 카드에서 바로 수정·삭제할 수 있다. */
export default function MyPapersPage({ papers, loadError, onRetry, onUpdate, onDelete, onHome }) {
  return (
    <div className="my-papers">
      <h1>
        내 논문
        {papers?.length > 0 && <span className="count">{papers.length}</span>}
      </h1>

      {loadError && (
        <div className="my-papers-notice" role="alert">
          <p>{loadError}</p>
          <button type="button" onClick={onRetry}>다시 불러오기</button>
        </div>
      )}
      {!papers && !loadError && <p className="my-papers-notice">불러오는 중입니다.</p>}
      {papers?.length === 0 && (
        <div className="my-papers-notice">
          <p>아직 올린 논문이 없습니다.</p>
          <button type="button" className="primary" onClick={onHome}>첫 논문 올리기</button>
        </div>
      )}

      <ul>
        {papers?.map((paper) => (
          <PaperItem key={paper.id} paper={paper} onUpdate={onUpdate} onDelete={onDelete} />
        ))}
      </ul>
    </div>
  )
}
