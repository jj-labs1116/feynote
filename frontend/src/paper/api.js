const BASE_URL = '/api/papers'

// 서버가 ProblemDetail로 에러를 돌려주면 detail에 사용자용 문구가 들어 있다
async function readDetail(response) {
  try {
    const body = await response.json()
    return typeof body?.detail === 'string' ? body.detail : null
  } catch {
    return null
  }
}

async function request(url, options) {
  let response
  try {
    response = await fetch(url, options)
  } catch {
    throw new Error('서버에 연결하지 못했습니다. 서버가 켜져 있는지 확인해 주세요.')
  }

  if (!response.ok) {
    const detail = await readDetail(response)
    if (response.status === 400) {
      throw new Error(detail ?? '입력한 내용을 확인해 주세요. 제목은 꼭 필요합니다.')
    }
    if (response.status === 404) {
      throw new Error(detail ?? '이미 삭제된 논문입니다. 새로고침해 주세요.')
    }
    if (response.status === 413) {
      throw new Error(detail ?? '파일 크기는 50MB를 넘을 수 없습니다.')
    }
    throw new Error('요청을 처리하지 못했습니다. 서버가 켜져 있는지 확인해 주세요.')
  }

  // 삭제(204)는 돌려주는 내용이 없다
  return response.status === 204 ? null : response.json()
}

function jsonOptions(method, paper) {
  return {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(paper),
  }
}

/** "attention_is_all_you_need.pdf" → "attention_is_all_you_need" */
export function titleFromFileName(fileName) {
  const title = fileName.replace(/\.pdf$/i, '').trim().slice(0, 500)
  return title || '제목 없는 논문'
}

export const getPapers = () => request(BASE_URL)
export const createPaper = (paper) => request(BASE_URL, jsonOptions('POST', paper))
export const updatePaper = (id, paper) => request(`${BASE_URL}/${id}`, jsonOptions('PUT', paper))
export const deletePaper = (id) => request(`${BASE_URL}/${id}`, { method: 'DELETE' })

// TODO: 서버에 PDF 업로드 API가 생기면 FormData로 파일 자체를 보내도록 이 함수만 바꾼다.
// 지금은 파일 이름을 제목으로 삼아 논문 정보만 등록한다. (PDF 파일은 아직 서버로 가지 않음)
export const uploadPdf = (file) =>
  createPaper({ title: titleFromFileName(file.name), authors: null, link: null })
