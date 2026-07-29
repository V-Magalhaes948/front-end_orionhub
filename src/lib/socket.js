import { io } from "socket.io-client";

let socket = null;

function getSocketUrl() {
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3001";
  return apiUrl.replace(/\/api\/?$/, ""); // remove o /api do final
}

export function getSocket() {
  if (!socket) {
    socket = io(getSocketUrl(), {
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
