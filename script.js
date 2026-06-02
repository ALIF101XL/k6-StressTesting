// k6 run --vus 1000 --duration 1000s script.js

import http from 'k6/http';
export default function () {
  http.get('https://cia.gov');
}