import { useCallback, useEffect, useState } from 'react'
import { createPaper, deletePaper, getPapers, updatePaper } from './api.js'
import PaperForm from './PaperForm.jsx'
import PaperItem from './PaperItem.jsx'

/** 논문 화면. 목록을 들고 있다가 등록·수정·삭제가 끝나면 서버에서 다시 불러온다. */
export default function PaperPage() {
  const [papers, setPapers] = useState(null) // null이면 아직 불러오는 중
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    try {
      setPapers(await getPapers())
      setError('')
    } catch (e) {
      setError(e.message)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const handleCreate = async (paper) => {
    await createPaper(paper)
    await load()
  }

  const handleUpdate = async (id, paper) => {
    await updatePaper(id, paper)
    await load()
  }

  const handleDelete = async (id) => {
    await deletePaper(id)
    await load()
  }

  return (
    <>
      <header className="board">
        <div className="inner">
          <p className="brand">파인노트</p>
          <h1>AI가 묻고, 내 말로 답하며 이해하는 논문 노트</h1>
          <PaperForm submitLabel="논문 등록" onSubmit={handleCreate} />
        </div>
      </header>

      <main className="papers inner">
        <h2>등록한 논문{papers && papers.length > 0 && ` ${papers.length}편`}</h2>

        {error && (
          <div className="notice" role="alert">
            <p>{error}</p>
            <button type="button" onClick={load}>다시 불러오기</button>
          </div>
        )}
        {!papers && !error && <p className="notice">불러오는 중입니다.</p>}
        {papers?.length === 0 && (
          <p className="notice">아직 등록한 논문이 없습니다. 제목만 적어도 등록할 수 있습니다.</p>
        )}

        <ul>
          {papers?.map((paper) => (
            <PaperItem key={paper.id} paper={paper} onUpdate={handleUpdate} onDelete={handleDelete} />
          ))}
        </ul>
      </main>
    </>
  )
}
