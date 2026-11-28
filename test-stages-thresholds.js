// INIT
import http from 'k6/http';
import { sleep, check } from 'k6';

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
            {
                threshold: 'p(85)<140',
                abortOnFail: true
            },
            {
                threshold: 'p(90)<124',
                abortOnFail: true
            },
            'p(95)<124'
        ],
        http_req_failed: ['rate<0.01'],
        checks: ['rate>0.99']
    },
    summaryTrendStats: ['avg', 'max', 'p(85)', 'p(95)', 'p(99)']
};

export function setup() {
    const url = 'http://localhost:3000/login'
    const payload = JSON.stringify({
        username: 'tiago',
        password: '123456'
    })
    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    }

    const res = http.post(url, payload, params);
    check(res, { "status is 200": (res) => res.status === 200 });
    console.log(res.body)
}

// export default function () {
//     const token = __ENV.TOKEN;
//     let res = http.get('http://localhost:3000/users', {
//         headers: {
//             Authorization: `Bearer ${token}`,
//         },
//     });

/**
  SETUP
  preparação para os testes, caso necessário
  tipo: get token...
*/

// VU CODE
export default function () {
    let res = http.get('https://quickpizza.grafana.com');
    check(res, { "status is 200": (res) => res.status === 200 });
    sleep(1);
}

// TEARDOWN