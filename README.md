# PeerJS Server

A minimal PeerJS signalling server using Express and the `peer` package.

Requirements
- Node 14+ (or newer LTS)

Install

Open PowerShell in the project folder and run:

```powershell
npm install
```

Environment

Create a `.env` file to override defaults (optional):

```
PORT=9000
PEER_PATH=/peerjs
HOST=0.0.0.0
DEBUG_PEER=1
```

Run

```powershell
npm start
```

The server exposes a health endpoint at `/health` and the PeerJS signalling endpoint at the `PEER_PATH` configurable above (default `/peerjs`).

Example client (browser):

```js
const peer = new Peer(undefined, {
  host: 'localhost',
  port: 9000,
  path: '/peerjs'
});

peer.on('open', id => console.log('My peer ID is:', id));
```

Notes

This server uses the `peer` package's ExpressPeerServer which provides a simple signalling server for WebRTC PeerJS clients.
