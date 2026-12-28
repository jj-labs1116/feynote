import { useEffect, useRef } from 'react'

/**
 * 화면 가운데 뜨는 메시지 창. message가 있으면 열리고, 확인·Esc로 닫으면 onClose를 부른다.
 * 브라우저 기본 <dialog>를 써서 뒤쪽 화면은 눌리지 않고, 키보드 포커스도 창 안에 머문다.
 * tone: 'error'(빨간 !) 또는 'info'(파란 i)
 */
export default function MessageDialog({ title, message, tone = 'error', onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (message && !dialog.open) dialog.showModal()
    if (!message && dialog.open) dialog.close()
  }, [message])

  return (
    <dialog ref={ref} className="message-dialog" onClose={onClose} aria-labelledby="message-dialog-title">
      <div className={`message-dialog-icon ${tone}`} aria-hidden="true">
        {tone === 'info' ? 'i' : '!'}
      </div>
      <h2 id="message-dialog-title">{title}</h2>
      <p>{message}</p>
      <form method="dialog">
        <button type="submit" className="primary" autoFocus>확인</button>
      </form>
    </dialog>
  )
}
