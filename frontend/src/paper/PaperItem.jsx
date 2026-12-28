import { useState } from 'react'
import PaperForm from './PaperForm.jsx'

// javascript: 같은 위험한 주소가 눌리지 않도록 웹 주소만 링크로 만든다
const isWebLink = (link) => /^https?:\/\//i.test(link ?? '')

const formatDate = (value) =>
  new Date(value).toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' })

/** 목록의 논문 한 편. mode에 따라 보기, 수정, 삭제 확인으로 바뀐다. */
export default function PaperItem({ paper, onUpdate, onDelete }) {
  const [mode, setMode] = useState('view')
  const [error, setError] = useState('')
  const [deleting, setDeleting] = useState(false)

  const handleUpdate = async (values) => {
    await onUpdate(paper.id, values)
    setMode('view')
  }

  const handleDelete = async () => {
    setDeleting(true)
    setError('')
    try {
      await onDelete(paper.id)
    } catch (e) {
      setError(e.message)
      setDeleting(false)
    }
  }

  if (mode === 'edit') {
    return (
      <li className="paper">
        <PaperForm
          paper={paper}
          submitLabel="저장"
          onSubmit={handleUpdate}
          onCancel={() => setMode('view')}
        />
      </li>
    )
  }

  return (
    <li className="paper">
      <h3>
        {isWebLink(paper.link) ? (
          <a href={paper.link} target="_blank" rel="noreferrer">{paper.title}</a>
        ) : (
          paper.title
        )}
      </h3>
      {paper.authors && <p className="authors">{paper.authors}</p>}
      {paper.link && !isWebLink(paper.link) && <p className="authors">{paper.link}</p>}

      {error && <p className="error" role="alert">{error}</p>}

      <div className="paper-footer">
        <time dateTime={paper.createdAt}>{formatDate(paper.createdAt)} 등록</time>
        {mode === 'confirm' ? (
          <div className="actions">
            <span>이 논문을 삭제할까요?</span>
            <button type="button" className="danger" onClick={handleDelete} disabled={deleting}>삭제</button>
            <button type="button" onClick={() => setMode('view')} disabled={deleting}>취소</button>
          </div>
        ) : (
          <div className="actions">
            <button type="button" aria-label={`${paper.title} 수정`} onClick={() => setMode('edit')}>수정</button>
            <button type="button" aria-label={`${paper.title} 삭제`} onClick={() => setMode('confirm')}>삭제</button>
          </div>
        )}
      </div>
    </li>
  )
}
