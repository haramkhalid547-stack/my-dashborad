const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`
    <h1>My Dashboard</h1>
    <p>Welcome to Node.js Dashboard</p>
    <h3>Total Users: 1250</h3>
    <h3>Revenue: $12500</h3>
    <h3>Orders: 320</h3>
  `);
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});
