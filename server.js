const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: "healthy" }));
    return;
  }
  res.writeHead(200);
  res.end(JSON.stringify({ message: "Hello from internal-api" }));
});

server.listen(8080, () => {
  console.log("internal-api listening on port 8080");
});