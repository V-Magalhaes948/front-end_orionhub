import { io } from "socket.io-client";

let socket = null;

export function getSocket() {
  if (!socket) {
    socket = io(import.meta.env.VITE_API_URL || "http://localhost:3001", {
      autoConnect: false,
      auth: (cb) => cb({ token: localStorage.getItem("token") }),
    });
  }
  return socket;
}

export function connectSocket() {
  const s = getSocket();
  if (s.connected) return;
  s.connect();
}

export function disconnectSocket() {
  socket?.disconnect();
}
