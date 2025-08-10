import http from 'http';
import { handler } from './app.js';

const server = http.createServer((req, res) => {
  handler(req, res);
});

server.listen(3000, () => {
  console.log('Local server running on http://localhost:3000');
});
