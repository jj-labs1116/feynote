// 서버 설정(application.yml의 max-file-size)과 같은 값. 바꿀 때는 둘 다 바꾼다.
export const MAX_SIZE_MB = 50
// 서버 설정(feynote.upload.max-pages)과 같은 값. 쪽수는 서버에서만 센다.
export const MAX_PAGES = 100

/**
 * 서버로 보내기 전에 화면에서 먼저 걸러 본다. 문제가 없으면 null, 있으면 안내 문구.
 * 진짜 검사는 서버(UploadFileValidator)가 하고, 여기는 사용자를 덜 기다리게 하려는 용도다.
 * 문구는 서버와 같게 맞춘다.
 */
export async function checkPdf(file) {
  if (file.size === 0) {
    return '빈 파일은 업로드할 수 없습니다.'
  }
  if (file.size > MAX_SIZE_MB * 1024 * 1024) {
    return `파일 크기는 ${MAX_SIZE_MB}MB를 넘을 수 없습니다.`
  }

  // PDF는 파일 맨 앞이 항상 "%PDF-"로 시작한다 (서버도 같은 방법으로 확인)
  const head = await file.slice(0, 5).text()
  if (head !== '%PDF-') {
    return 'PDF 파일만 업로드할 수 있습니다.'
  }
  return null
}
