const http = require('http');

const server = http.createServer((req, res) => {
  console.log('Request received');
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello, My name is Namkea!');
});

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});