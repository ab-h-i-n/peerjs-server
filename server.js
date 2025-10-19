require('dotenv').config();
const express = require('express');
const { ExpressPeerServer } = require('peer');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 9000;
const PEER_PATH = process.env.PEER_PATH || '/peerjs';
const HOST = process.env.HOST || '0.0.0.0';

app.use(morgan('dev'));

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const server = app.listen(PORT, HOST, () => {
  console.log(`PeerJS server listening on http://${HOST}:${PORT}${PEER_PATH}`);
});

const peerServer = ExpressPeerServer(server, {
  // Do NOT set `path` here when mounting with `app.use(PEER_PATH, ...)`.
  // If `path` equals the mount point the requests end up at /peerjs/peerjs/...
  debug: !!process.env.DEBUG_PEER
});

peerServer.on('connection', (client) => {
  console.log('peer connected:', client.id);
});

peerServer.on('disconnect', (client) => {
  console.log('peer disconnected:', client.id);
});

app.use(PEER_PATH, peerServer);

console.log(`PeerJS endpoint mounted at ${PEER_PATH}`);

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('Shutting down...');
  server.close(() => process.exit(0));
});
