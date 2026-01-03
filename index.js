import { serve } from 'bun';

serve({
  port: 8080,
  async fetch(req) {
    const url = new URL(req.url);
    let filePath;

    if (url.pathname === '/' || url.pathname === '/index.html') {
      filePath = 'index.html';
    } else if (url.pathname === '/about') {
      filePath = 'about.html';
    } else if (url.pathname === '/contact-me') {
      filePath = 'contact-me.html';
    } else {
      filePath = '404.html'; // Serve custom 404 page
    }

    const file = Bun.file(filePath);
    return new Response(file, {
      headers: { 'Content-Type': 'text/html' },
      status: filePath === '404.html' ? 404 : 200, // Optional: proper status
    });
  },
});

console.log('Server running at http://localhost:8080');
