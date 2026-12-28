import { useEffect, useState } from 'react'

/** 화면에 스크롤이 생기면 오른쪽 아래에 "맨 위로 / 맨 아래로" 버튼을 띄운다. */
export default function ScrollButtons() {
  const [atTop, setAtTop] = useState(true)
  const [atBottom, setAtBottom] = useState(true)

  useEffect(() => {
    const update = () => {
      const root = document.documentElement
      setAtTop(window.scrollY <= 4)
      setAtBottom(window.innerHeight + window.scrollY >= root.scrollHeight - 4)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    // 논문이 늘어나 화면 길이가 바뀌어도 다시 계산한다
    const observer = new ResizeObserver(update)
    observer.observe(document.body)

    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      observer.disconnect()
    }
  }, [])

  // 위아래 모두 끝이면 스크롤이 없는 것
  if (atTop && atBottom) return null

  const scrollTo = (top) => window.scrollTo({ top, behavior: 'smooth' })

  return (
    <div className="scroll-buttons">
      <button
        type="button"
        aria-label="맨 위로"
        disabled={atTop}
        onClick={() => scrollTo(0)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 15 6-6 6 6" /></svg>
      </button>
      <button
        type="button"
        aria-label="맨 아래로"
        disabled={atBottom}
        onClick={() => scrollTo(document.documentElement.scrollHeight)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </button>
    </div>
  )
}
