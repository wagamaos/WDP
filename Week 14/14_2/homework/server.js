const fs = require('fs');
const http = require('http');
const path = require('path');

const host = process.env.HOST || '0.0.0.0';
const port = Number(process.env.PORT) || 3000;
const pagePath = path.join(__dirname, 'server.html');

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, {
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'no-store',
    'Content-Type': 'application/json; charset=utf-8'
  });
  response.end(JSON.stringify(data));
}

const server = http.createServer((request, response) => {
  const requestUrl = new URL(request.url, `http://${host}:${port}`);

  if (request.method === 'OPTIONS') {
    response.writeHead(204, {
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Origin': '*'
    });
    response.end();
    return;
  }

  if (request.method !== 'GET') {
    sendJson(response, 405, { error: 'Method not allowed. Use GET.' });
    return;
  }

  if (requestUrl.pathname === '/api/status') {
    sendJson(response, 200, {
      status: 'ok',
      message: 'The Node.js server is running.',
      uptimeSeconds: Math.floor(process.uptime())
    });
    return;
  }

  if (requestUrl.pathname !== '/' && requestUrl.pathname !== '/index.html') {
    sendJson(response, 404, { error: 'Route not found.' });
    return;
  }

  fs.readFile(pagePath, (error, page) => {
    if (error) {
      response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end(`Could not load server.html: ${error.message}`);
      return;
    }

    response.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Content-Type-Options': 'nosniff'
    });
    response.end(page);
  });
});

server.listen(port, host, () => {
  console.log(`Node.js server running at http://${host}:${port}`);
});

server.on('error', (error) => {
  console.error(`Server error: ${error.message}`);
  process.exitCode = 1;
});
