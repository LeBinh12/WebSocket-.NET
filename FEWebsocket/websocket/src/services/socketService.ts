let socket: WebSocket | null = null;

export const connectSocket = (userId: number) => {
  if (!socket || socket.readyState === WebSocket.CLOSED) {
    socket = new WebSocket(`ws://localhost:8181/chat?userId=${userId}`);

    socket.onopen = () => {
      console.log("✅ Socket connected", socket);
    };

    socket.onclose = () => {
      console.log("❌ Socket closed");
    };

    socket.onerror = (error) => {
      console.error("⚠️ Socket error:", error, socket);
    };
  }
  return socket;
};

export const getSocket = () => socket;

export const sendMessage = (toUserId: number, text: string) => {
    if (socket && socket.readyState === WebSocket.OPEN) {
          console.log("✉️ [sendMessage] Using socket:", socket);

    socket.send(JSON.stringify({  toUserId: toUserId.toString(), text }));
  } else {
    console.warn("⚠️ Socket chưa mở, không thể gửi message", socket);
  }
};

export const disconnectSocket = () => {
  if (socket) {
    socket.close();
    socket = null;
  }
};
