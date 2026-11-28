// INIT
import http from 'k6/http'
import { sleep, check } from 'k6'
import { loginAdmin } from '../support/helpers/auth.helper.js'

export const options = {
    stages: [
        { duration: '3s', target: 5 },
        { duration: '5s', target: 5 },
        { duration: '2s', target: 10 },
        { duration: '10s', target: 10 },
        { duration: '3s', target: 0 }
    ],
    thresholds: {
        http_req_duration: [
            { threshold: 'p(85)<140', abortOnFail: true },
            { threshold: 'p(90)<124', abortOnFail: true },
            'p(95)<124'
        ],
        http_req_failed: ['rate<0.01'],
        checks: ['rate>0.99']
    },
    summaryTrendStats: ['avg', 'max', 'p(85)', 'p(95)', 'p(99)']
}

export function setup() {
    return loginAdmin()
}

const PETS_URL = `${__ENV.BASE_URL}/pets`

// VU CODE
export default function (data) {
    const params = {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${data.token}`
        }
    }

    const res = http.get(PETS_URL, params)

    check(res, {
        "status is 200": (res) => res.status === 200
    })
    sleep(1)
}

// TEARDOWN