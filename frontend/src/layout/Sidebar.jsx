/**
 * 왼쪽 사이드탭.
 * "최근 올린 논문"은 로그인한 사람에게만 보이고, 로그인 전에는 안내 문구를 보여 준다.
 * (로그인 기능이 생기면 isLoggedIn을 연결)
 */
export default function Sidebar({ isLoggedIn, papers, loadError, selectedId, newId, onHome, onSelect, onRetry }) {
  return (
    <aside className="sidebar">
      <button type="button" className="brand" onClick={onHome}>
        <span className="brand-mark" aria-hidden="true">F</span>
        파인노트
      </button>

      <button type="button" className="primary new-paper" onClick={onHome}>
        + 새 논문 올리기
      </button>

      {isLoggedIn ? (
        <section className="recent-side" aria-labelledby="recent-title">
          <h2 id="recent-title">
            최근 올린 논문
            {papers && papers.length > 0 && <span className="count">{papers.length}</span>}
          </h2>

          {loadError && (
            <div className="side-notice" role="alert">
              <p>{loadError}</p>
              <button type="button" onClick={onRetry}>다시 불러오기</button>
            </div>
          )}
          {!papers && !loadError && <p className="side-notice">불러오는 중입니다.</p>}
          {papers?.length === 0 && <p className="side-notice">아직 올린 논문이 없습니다.</p>}

          <ul>
            {papers?.map((paper) => (
              <li key={paper.id}>
                <button
                  type="button"
                  className={[
                    'paper-link',
                    paper.id === selectedId && 'is-active',
                    paper.id === newId && 'is-new',
                  ].filter(Boolean).join(' ')}
                  aria-current={paper.id === selectedId ? 'page' : undefined}
                  title={paper.title}
                  onClick={() => onSelect(paper.id)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 3h7l5 5v13H7zM14 3v5h5" />
                  </svg>
                  <span>{paper.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <p className="side-hint">
          <strong>최근 올린 논문</strong>은 로그인하면 여기에서 볼 수 있어요.
        </p>
      )}
    </aside>
  )
}
