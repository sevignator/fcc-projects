import http from 'http';
import fs from 'fs';
import WebSocket, { WebSocketServer } from 'ws';

const PORT = 3001;

const server = http.createServer((req, res) => {
  const resource = {
    filePath: '',
    contentType: ''
  };

  switch (req.url) {
    case '/':
    case '/index.html': {
      resource.filePath = './public/index.html';
      resource.contentType = 'text/html';
      break;
    }
    case '/script.js': {
      resource.filePath = './public/script.js';
      resource.contentType = 'text/javascript';
      break;
    }
  }

  fs.readFile(resource.filePath, 'utf-8', (err, data) => {
    if (err) {
      res.writeHead(404, { 'ContentType': 'text/plain' });
      res.end('404: Not Found');
    }

    res.writeHead(200, { 'Content-Type': resource.contentType });
    res.end(data);
  });
});

const wss = new WebSocketServer({ server });

wss.on('connection', (socket, req) => {
  if (!req.url) {
    throw new Error('Missing URL from the request');
  }

  const username = new URL(req.url, 'http://localhost').searchParams.get('username');

  broadcastMessage(wss.clients, JSON.stringify({
    type: 'system',
    text: `${username} joined`
  }));

  socket.on('message', (data) => {
    const { username, text } = JSON.parse(data.toString());

    broadcastMessage(wss.clients, JSON.stringify({
      type: 'chat',
      username,
      text
    }));
  });

  socket.on('close', () => {
    broadcastMessage(wss.clients, JSON.stringify({
      type: 'system',
      text: `${username} left`
    }));
  });
});

function broadcastMessage(clients, message) {
  clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
}

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
