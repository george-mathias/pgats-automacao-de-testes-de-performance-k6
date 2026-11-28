import http from 'k6/http'
import { check } from 'k6'

export function loginAdmin() {
  const LOGIN_URL = `${__ENV.BASE_URL}/login`
  
  const payload = JSON.stringify({
    username: __ENV.ADMIN_USERNAME,
    password: __ENV.ADMIN_PASSWORD,
  })

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  }

  const res = http.post(LOGIN_URL, payload, params)

  check(res, {
    'login status is 200': (r) => r.status === 200,
  })

  return { token: res.json('token') }
}