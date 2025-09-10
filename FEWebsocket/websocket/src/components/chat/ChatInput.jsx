import React, { useState } from "react";

const ChatInput = ({ onSend }) => {
    const [text, setText] = useState("");

    const handleSend = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        onSend(text);
        setText("");
    };

    return (
        <form onSubmit={handleSend} className="p-4 flex border-t bg-white">
            <input
                type="text"
                className="flex-1 p-3 border rounded-l-lg focus:outline-none"
                placeholder="Type a message..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white px-4 rounded-r-lg">
                Send
            </button>
        </form>
    );
};

export default ChatInput;