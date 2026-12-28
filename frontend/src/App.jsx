import { useCallback, useEffect, useState } from 'react'
import MessageDialog from './common/MessageDialog.jsx'
import ScrollButtons from './common/ScrollButtons.jsx'
import HomePage from './home/HomePage.jsx'
import Sidebar from './layout/Sidebar.jsx'
import { deletePaper, getPapers, titleFromFileName, updatePaper, uploadPdf } from './paper/api.js'
import MyPapersPage from './paper/MyPapersPage.jsx'
import PaperItem from './paper/PaperItem.jsx'
import { checkPdf } from './upload/checkPdf.js'

const NOTICE_MS = 4000

/**
 * 앱 전체 틀: 왼쪽 사이드탭 + 오른쪽 본문(위에 로그인 버튼).
 * 본문은 selectedId가 있으면 그 논문 상세, 없으면 홈 또는 내 논문 목록을 보여 준다.
 */
export default function App() {
  const [papers, setPapers] = useState(null) // null이면 아직 불러오는 중
  const [loadError, setLoadError] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [showMyPapers, setShowMyPapers] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [dialog, setDialog] = useState(null) // { title, message, tone }
  const [notice, setNotice] = useState('') // 잠깐 떴다 사라지는 알림
  const [newId, setNewId] = useState(null) // 방금 올린 논문을 잠깐 강조

  // TODO: 로그인 기능이 생기면 실제 로그인 상태로 바꾼다
  const isLoggedIn = false

  const load = useCallback(async () => {
    try {
      setPapers(await getPapers())
      setLoadError('')
    } catch (e) {
      setLoadError(e.message)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  // 알림과 강조는 몇 초 뒤 저절로 사라진다
  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => {
      setNotice('')
      setNewId(null)
    }, NOTICE_MS)
    return () => clearTimeout(timer)
  }, [notice])

  const showError = (message) => setDialog({ title: '올릴 수 없는 파일이에요', message, tone: 'error' })

  const goHome = () => {
    setSelectedId(null)
    setShowMyPapers(false)
  }

  // 올려도 화면은 그대로 두고, 왼쪽 "최근 올린 논문"에 새 논문이 나타나게 한다
  const handleUpload = async (file) => {
    const problem = await checkPdf(file)
    if (problem) {
      showError(problem)
      return
    }

    setUploading(true)
    try {
      const id = await uploadPdf(file)
      await load()
      setNewId(id)
      const title = titleFromFileName(file.name)
      setNotice(
        isLoggedIn
          ? `"${title}"을(를) 올렸습니다. 왼쪽 최근 올린 논문에서 볼 수 있어요.`
          : `"${title}"을(를) 올렸습니다. 오른쪽 위 내 논문에서 볼 수 있어요.`,
      )
    } catch (e) {
      showError(e.message)
    } finally {
      setUploading(false)
    }
  }

  const handleUpdate = async (id, paper) => {
    await updatePaper(id, paper)
    await load()
  }

  const handleDelete = async (id) => {
    await deletePaper(id)
    setSelectedId(null)
    await load()
    setNotice('논문을 삭제했습니다.')
  }

  const handleLogin = () =>
    setDialog({ title: '로그인은 준비 중이에요', message: '곧 로그인하고 내 논문을 모아 볼 수 있게 됩니다.', tone: 'info' })

  // TODO: 로그인 기능이 생기면 로그인한 사람에게만, 본인 논문만 보여 준다
  const handleMyPapers = () => {
    setSelectedId(null)
    setShowMyPapers(true)
  }

  const selected = papers?.find((paper) => paper.id === selectedId)

  return (
    <div className="app">
      <Sidebar
        isLoggedIn={isLoggedIn}
        papers={papers}
        loadError={loadError}
        selectedId={selectedId}
        newId={newId}
        onHome={goHome}
        onSelect={setSelectedId}
        onRetry={load}
      />

      <div className="main">
        <header className="topbar">
          <button type="button" className="my-papers-button" onClick={handleMyPapers}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 3h7l5 5v13H7zM14 3v5h5" />
            </svg>
            내 논문
          </button>
          <button type="button" className="login" onClick={handleLogin}>로그인</button>
        </header>

        <main className="content">
          {selected ? (
            <div className="detail">
              <button type="button" className="back" onClick={goHome}>← 홈으로</button>
              {/* key: 다른 논문을 고르면 수정 중이던 상태를 새로 시작한다 */}
              <ul>
                <PaperItem key={selected.id} paper={selected} onUpdate={handleUpdate} onDelete={handleDelete} />
              </ul>
            </div>
          ) : showMyPapers ? (
            <MyPapersPage
              papers={papers}
              loadError={loadError}
              onRetry={load}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
              onHome={goHome}
            />
          ) : (
            <HomePage uploading={uploading} onUpload={handleUpload} onError={showError} />
          )}
        </main>
      </div>

      {notice && (
        <div className="toast" role="status">
          {notice}
        </div>
      )}

      <ScrollButtons />

      <MessageDialog
        title={dialog?.title}
        message={dialog?.message}
        tone={dialog?.tone}
        onClose={() => setDialog(null)}
      />
    </div>
  )
}
