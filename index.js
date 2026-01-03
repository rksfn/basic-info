import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = http.createServer((req, res) => {
  if (!req.url) {
    res.statusCode = 400;
    res.end();
    return;
  }

  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  let filePath;
  if (url.pathname === '/' || url.pathname === '/index.html') {
    filePath = 'index.html';
  } else if (url.pathname === '/about') {
    filePath = 'about.html';
  } else if (url.pathname === '/contact-me') {
    filePath = 'contact-me.html';
  } else {
    filePath = '404.html';
  }

  const fullPath = path.join(__dirname, filePath);

  fs.readFile(fullPath, (err, data) => {
    if (err) {
      // File not found or read error
      res.statusCode = 500;
      res.setHeader('Content-Type', 'text/plain');
      res.end('Internal Server Error');
      return;
    }

    res.setHeader('Content-Type', 'text/html');
    res.statusCode = filePath === '404.html' ? 404 : 200;
    res.end(data);
  });
});

const port = 8080;
server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
