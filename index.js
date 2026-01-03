import { serve } from 'bun';

serve({
  port: 8080,
  async fetch(req) {
    const url = new URL(req.url);
    let filePath;

    if (url.pathname === '/' || url.pathname === '/') {
      filePath = 'index.html';
    } else if (url.pathname === '/about') {
      filePath = 'about.html';
    } else if (url.pathname === '/contact-me') {
      filePath = 'contact-me.html';
    } else {
      filePath = '404.html';  // Serve custom 404 page for unknown paths
    }

    try {
      const file = await Bun.file(filePath).text();
      const status = filePath === '404.html' ? 404 : 200;
      return new Response(file, {
        status,
        headers: { 'Content-Type': 'text/html' }
      });
    } catch {
      // If even 404.html is missing, fall back to plain text error
      return new Response('Server error', { status: 500 });
    }
  },
});

console.log('Server running at http://localhost:8080');
