import { useRef, useState } from 'react'
import { MAX_PAGES, MAX_SIZE_MB } from './checkPdf.js'

/** PDF를 끌어다 놓거나 눌러서 고르는 상자. 고른 파일은 onSelect로 넘긴다. */
export default function UploadBox({ uploading, onSelect, onError }) {
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)

  const pick = (files) => {
    if (!files || files.length === 0) return
    if (files.length > 1) {
      onError('논문은 한 번에 하나씩 올릴 수 있습니다.')
      return
    }
    onSelect(files[0])
  }

  const handleChange = (event) => {
    pick(event.target.files)
    event.target.value = '' // 같은 파일을 다시 골라도 change가 일어나게 비운다
  }

  const handleDrop = (event) => {
    event.preventDefault() // 브라우저가 PDF를 새 탭에서 여는 기본 동작을 막는다
    setDragging(false)
    if (!uploading) pick(event.dataTransfer.files)
  }

  return (
    <div
      className={`upload-box${dragging ? ' is-dragging' : ''}${uploading ? ' is-uploading' : ''}`}
      onDragOver={(event) => {
        event.preventDefault()
        setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
    >
      <svg className="upload-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 16V4m0 0-4.5 4.5M12 4l4.5 4.5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
      </svg>

      <p className="upload-title">
        {uploading ? '올리는 중입니다…' : 'PDF 파일을 여기에 끌어다 놓으세요'}
      </p>
      <p className="upload-or">또는</p>

      <button
        type="button"
        className="primary large"
        onClick={() => inputRef.current.click()}
        disabled={uploading}
      >
        파일 선택
      </button>

      <p className="upload-limit">PDF · 최대 {MAX_SIZE_MB}MB · {MAX_PAGES}쪽까지</p>

      <input
        ref={inputRef}
        type="file"
        accept="application/pdf,.pdf"
        onChange={handleChange}
        hidden
      />
    </div>
  )
}
