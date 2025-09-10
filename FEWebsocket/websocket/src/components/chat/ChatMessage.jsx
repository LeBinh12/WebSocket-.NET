import React from "react";

const ChatMessage = ({ message }) => (
    <div className={`p-3 my-1 max-w-xs rounded-lg ${message.isMine ? "bg-blue-500 text-white self-end" : "bg-gray-300 text-black self-start"}`}>
        {message.text}
    </div>
);

export default ChatMessage;
