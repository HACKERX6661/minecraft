// ============================================================
// MINECRAFT WEB EDITION — Serverless PeerJS Multiplayer
// Funktioniert 100% ohne eigenen Server direkt auf GitHub Pages!
// ============================================================

export class MinecraftMultiplayer {
  constructor(callbacks) {
    this.cb = callbacks;
    this.peer = null;
    this.conns = new Map(); // peerId -> DataConnection
    this.hostConn = null;
    this.isHost = false;
    this.roomCode = '';
    this.playerName = 'Steve';
    this.connected = false;
    this.PeerCtor = window.Peer || null;
  }

  _genCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = 'MC-';
    for (let i = 0; i < 4; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  _ensurePeer() {
    if (!window.Peer) {
      throw new Error('PeerJS wurde nicht geladen (Internetverbindung prüfen).');
    }
    this.PeerCtor = window.Peer;
  }

  host(name) {
    this._ensurePeer();
    this.disconnect();
    this.playerName = name || 'Host';
    this.isHost = true;
    this.roomCode = this._genCode();

    return new Promise((resolve, reject) => {
      const peer = new this.PeerCtor(this.roomCode.toLowerCase());
      this.peer = peer;

      peer.on('open', () => {
        this.connected = true;
        this.cb.onStatus(`Host online · Code: ${this.roomCode}`, true, this.roomCode);
        resolve(this.roomCode);
      });

      peer.on('connection', (conn) => {
        this.conns.set(conn.peer, conn);
        conn.on('open', () => {
          this.cb.onSystemMsg('Ein Spieler ist beigetreten!');
          // Send current block edits so new player sees our builds!
          const snapshot = this.cb.getWorldEdits();
          conn.send({ type: 'snapshot', edits: snapshot });
        });
        conn.on('data', (data) => {
          this._handleMessage(data, conn.peer);
          // Relay to other guests
          for (const [id, c] of this.conns.entries()) {
            if (id !== conn.peer && c.open) c.send(data);
          }
        });
        conn.on('close', () => {
          this.conns.delete(conn.peer);
          this.cb.onPlayerLeave(conn.peer);
        });
      });

      peer.on('error', (err) => {
        this.cb.onStatus(`Fehler: ${err.message || err.type}`, false, '');
        reject(err);
      });
    });
  }

  join(code, name) {
    this._ensurePeer();
    this.disconnect();
    this.playerName = name || 'Spieler';
    this.isHost = false;
    this.roomCode = (code || '').trim().toUpperCase();
    if (!this.roomCode.startsWith('MC-')) this.roomCode = 'MC-' + this.roomCode;

    return new Promise((resolve, reject) => {
      const peer = new this.PeerCtor();
      this.peer = peer;

      peer.on('open', () => {
        const conn = peer.connect(this.roomCode.toLowerCase());
        this.hostConn = conn;
        conn.on('open', () => {
          this.connected = true;
          this.cb.onStatus(`Verbunden mit ${this.roomCode}`, true, this.roomCode);
          resolve(this.roomCode);
        });
        conn.on('data', (data) => this._handleMessage(data, conn.peer));
        conn.on('close', () => {
          this.connected = false;
          this.cb.onStatus('Verbindung getrennt', false, '');
        });
        conn.on('error', (err) => reject(err));
      });

      peer.on('error', (err) => {
        this.cb.onStatus(`Verbindungsfehler: ${err.message || err.type}`, false, '');
        reject(err);
      });
    });
  }

  _handleMessage(data, fromId) {
    if (!data || typeof data !== 'object') return;
    if (data.type === 'snapshot' && Array.isArray(data.edits)) {
      for (const [x, y, z, id] of data.edits) {
        this.cb.onRemoteBlock(x, y, z, id);
      }
    } else if (data.type === 'block') {
      this.cb.onRemoteBlock(data.x, data.y, data.z, data.blockId);
    } else if (data.type === 'move') {
      this.cb.onRemoteMove(data.id || fromId, data);
    } else if (data.type === 'chat') {
      this.cb.onChat(data.sender, data.text);
    }
  }

  broadcast(payload) {
    if (!this.connected) return;
    const msg = { ...payload, id: this.peer?.id || 'local' };
    if (this.isHost) {
      for (const c of this.conns.values()) {
        if (c.open) c.send(msg);
      }
    } else if (this.hostConn?.open) {
      this.hostConn.send(msg);
    }
  }

  sendBlock(x, y, z, blockId) {
    this.broadcast({ type: 'block', x, y, z, blockId });
  }

  sendMove(x, y, z, yaw, name) {
    this.broadcast({ type: 'move', x, y, z, yaw, name });
  }

  sendChat(sender, text) {
    this.broadcast({ type: 'chat', sender, text });
  }

  disconnect() {
    this.connected = false;
    for (const c of this.conns.values()) c.close();
    this.conns.clear();
    if (this.hostConn) this.hostConn.close();
    this.hostConn = null;
    if (this.peer) this.peer.destroy();
    this.peer = null;
  }
}
