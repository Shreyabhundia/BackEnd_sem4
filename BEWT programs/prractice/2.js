const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });

  if (req.url === '/' || req.url === '/home') {
    res.end(`
      <h1>Home Page</h1>
      <a href="/about">About</a> |
      <a href="/services">Services</a> |
      <a href="/contact">Contact</a> |
      <a href="/help">Help</a>
    `);

  } else if (req.url === '/about') {
    res.end(`
      <h1>About Page</h1>
      <p>This is the About page.</p>
      <a href="/home">Home</a>
    `);

  } else if (req.url === '/services') {
    res.end(`
      <h1>Services Page</h1>
      <p>We provide web development services.</p>
      <a href="/home">Home</a>
    `);

  } else if (req.url === '/contact') {
    res.end(`
      <h1>Contact Page</h1>
      <p>Email: contact@example.com</p>
      <a href="/home">Home</a>
    `);

  } else if (req.url === '/help') {
    res.end(`
      <h1>Help Page</h1>
      <p>How can we help you?</p>
      <a href="/home">Home</a>
    `);

  } else {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end('<h1>404 - Page Not Found</h1>');
  }
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
