const FINNHUB_TOKEN = import.meta.env.VITE_FINNHUB_API_KEY;

class FinnhubSocket {
  constructor() {
    this.socket = null;
    this.subscribers = new Map();
    this.connected = false;
    this.connecting = false;
    this.reconnectTimer = null;
  }

  connect() {
    if (this.socket || this.connecting) return;

    if (!FINNHUB_TOKEN) {
      console.error(
        "VITE_FINNHUB_API_KEY is missing. Add it to Client/.env to enable live prices."
      );
      return;
    }

    this.connecting = true;

    this.socket = new WebSocket(`wss://ws.finnhub.io?token=${FINNHUB_TOKEN}`);

    this.socket.onopen = () => {
      this.connected = true;
      this.connecting = false;

      for (const symbol of this.subscribers.keys()) {
        this._sendSubscribe(symbol);
      }
    };

    this.socket.onmessage = (event) => {
      let message;

      try {
        message = JSON.parse(event.data);
      } catch {
        return;
      }

      if (message.type !== "trade" || !message.data) return;

      for (const tick of message.data) {
        const callbacks = this.subscribers.get(tick.s);
        if (!callbacks) continue;

        for (const cb of callbacks) {
          cb({ symbol: tick.s, price: tick.p, timestamp: tick.t, volume: tick.v });
        }
      }
    };

    this.socket.onclose = () => {
      this.connected = false;
      this.socket = null;

      if (this.subscribers.size > 0 && !this.reconnectTimer) {
        this.reconnectTimer = setTimeout(() => {
          this.reconnectTimer = null;
          this.connect();
        }, 3000);
      }
    };

    this.socket.onerror = () => {
    };
  }

  _sendSubscribe(symbol) {
    if (this.socket && this.connected) {
      this.socket.send(JSON.stringify({ type: "subscribe", symbol }));
    }
  }

  _sendUnsubscribe(symbol) {
    if (this.socket && this.connected) {
      this.socket.send(JSON.stringify({ type: "unsubscribe", symbol }));
    }
  }

  subscribe(symbol, callback) {
    if (!symbol) return () => {};

    this.connect();

    if (!this.subscribers.has(symbol)) {
      this.subscribers.set(symbol, new Set());
      this._sendSubscribe(symbol);
    }

    this.subscribers.get(symbol).add(callback);

    return () => {
      const set = this.subscribers.get(symbol);
      if (!set) return;

      set.delete(callback);

      if (set.size === 0) {
        this.subscribers.delete(symbol);
        this._sendUnsubscribe(symbol);
      }
    };
  }
}

const finnhubSocket = new FinnhubSocket();

export default finnhubSocket;
