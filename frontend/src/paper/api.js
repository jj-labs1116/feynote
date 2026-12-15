const BASE_URL = '/api/papers'

async function request(url, options) {
  let response
  try {
    response = await fetch(url, options)
  } catch {
    throw new Error('서버에 연결하지 못했습니다. 서버가 켜져 있는지 확인해 주세요.')
  }

  if (response.status === 400) {
    throw new Error('입력한 내용을 확인해 주세요. 제목은 꼭 필요합니다.')
  }
  if (response.status === 404) {
    throw new Error('이미 삭제된 논문입니다. 새로고침해 주세요.')
  }
  if (!response.ok) {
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

export const getPapers = () => request(BASE_URL)
export const createPaper = (paper) => request(BASE_URL, jsonOptions('POST', paper))
export const updatePaper = (id, paper) => request(`${BASE_URL}/${id}`, jsonOptions('PUT', paper))
export const deletePaper = (id) => request(`${BASE_URL}/${id}`, { method: 'DELETE' })
