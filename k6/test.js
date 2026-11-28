// INIT
import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
  summaryTrendStats: ['avg', 'max', 'p(85)', 'p(95)', 'p(99)'],
  vus: 10,
  duration: '5s'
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