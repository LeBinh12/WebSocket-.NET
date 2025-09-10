import React, { useState, useRef, useEffect } from "react";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import { getSocket, sendMessage } from "../../services/socketService";
import { useRecoilValue } from "recoil";
import { userState } from "../../recoil/user";

const ChatWindow = ({ user }) => {
    const [conversations, setConversations] = useState({}); // lưu { userId: [messages] }
    const userRecoil = useRecoilValue(userState);
    const messagesEndRef = useRef(null);

    // Lấy messages của user hiện tại
    const currentMessages = conversations[user.userId] || [];

    useEffect(() => {
        const socket = getSocket();
        if (!socket) return;

        socket.onmessage = (event) => {
            try {
                const data = event.data;
                const receivedMessage = JSON.parse(data);

                // Xác định tin nhắn thuộc về ai
                const fromUserId = receivedMessage.fromUserId;
                const toUserId = receivedMessage.toUserId;

                const otherUserId =
                    fromUserId === userRecoil.userId ? toUserId : fromUserId;

                setConversations((prev) => {
                    const prevMsgs = prev[otherUserId] || [];
                    return {
                        ...prev,
                        [otherUserId]: [
                            ...prevMsgs,
                            {
                                id: prevMsgs.length + 1,
                                text: receivedMessage.text,
                                isMine: fromUserId === userRecoil.userId,
                            },
                        ],
                    };
                });
            } catch (err) {
                console.warn("⚠️ Nhận tin nhắn không phải JSON:", event.data);
            }
        };
    }, [userRecoil.userId]);

    const handleSend = (text) => {
        const toUserId = user.userId;
        sendMessage(toUserId, text);

        setConversations((prev) => {
            const prevMsgs = prev[toUserId] || [];
            return {
                ...prev,
                [toUserId]: [
                    ...prevMsgs,
                    {
                        id: prevMsgs.length + 1,
                        text,
                        isMine: true,
                    },
                ],
            };
        });
    };

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [currentMessages]);

    return (
        <div className="flex flex-col h-full">
            <div className="p-4 font-bold border-b bg-white">{user.userName}</div>
            <div className="flex-1 p-4 overflow-y-auto flex flex-col">
                {currentMessages.map((msg) => (
                    <ChatMessage key={msg.id} message={msg} />
                ))}
                <div ref={messagesEndRef}></div>
            </div>
            <ChatInput onSend={handleSend} />
        </div>
    );
};

export default ChatWindow;
