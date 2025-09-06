import request from 'superagent'

const API_URL = 'http://localhost:5000/api'

export const getHelloMessage = async () => {
  const res = await request.get(`${API_URL}/hello`)
  return res.body
}
