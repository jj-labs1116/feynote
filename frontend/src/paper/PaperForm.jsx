import { useState } from 'react'

const EMPTY = { title: '', authors: '', link: '' }

/** 등록과 수정이 같이 쓰는 입력 폼. paper를 넘기면 그 값으로 채워진다. */
export default function PaperForm({ paper, submitLabel, onSubmit, onCancel }) {
  const [values, setValues] = useState({
    title: paper?.title ?? '',
    authors: paper?.authors ?? '',
    link: paper?.link ?? '',
  })
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const handleChange = (event) => {
    setValues({ ...values, [event.target.name]: event.target.value })
  }

  const handleSubmit = async (event) => {
    event.preventDefault() // 폼의 기본 동작인 페이지 새로고침을 막는다

    const title = values.title.trim()
    if (!title) {
      setError('제목을 입력해 주세요.')
      return
    }

    setSaving(true)
    setError('')
    try {
      await onSubmit({
        title,
        authors: values.authors.trim() || null,
        link: values.link.trim() || null,
      })
      if (!paper) setValues(EMPTY)
    } catch (e) {
      setError(e.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="paper-form" onSubmit={handleSubmit}>
      <label>
        제목
        <input
          name="title"
          className="title-input"
          value={values.title}
          onChange={handleChange}
          maxLength={500}
          autoFocus={Boolean(paper)}
          autoComplete="off"
          required
        />
      </label>
      <label>
        저자 (선택)
        <input
          name="authors"
          value={values.authors}
          onChange={handleChange}
          maxLength={1000}
          autoComplete="off"
        />
      </label>
      <label>
        링크 (선택)
        <input
          name="link"
          type="url"
          pattern="https?://.+"
          title="http:// 또는 https://로 시작하는 주소를 넣어 주세요."
          placeholder="https://"
          value={values.link}
          onChange={handleChange}
          maxLength={255}
          autoComplete="off"
        />
      </label>

      {error && <p className="error" role="alert">{error}</p>}

      <div className="actions">
        <button type="submit" className="primary" disabled={saving}>{submitLabel}</button>
        {onCancel && <button type="button" onClick={onCancel}>취소</button>}
      </div>
    </form>
  )
}
