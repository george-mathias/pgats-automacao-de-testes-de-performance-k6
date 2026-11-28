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
  summaryTrendStats: ['avg', 'max', 'p(85)', 'p(95)', 'p(99)']
};

/**
  SETUP
  preparação para os testes, caso necessário
  tipo: get token...
*/

// VU CODE
export default function() {
  let res = http.get('https://quickpizza.grafana.com');
  check(res, { "status is 200": (res) => res.status === 200 });
  sleep(1);
}

// TEARDOWN