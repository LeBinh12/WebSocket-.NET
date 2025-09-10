import React, { useState } from "react";
import ChatList from "../components/Chat/ChatList";
import ChatWindow from "../components/Chat/ChatWindow";

const ChatRoom = () => {
    const [selectedUser, setSelectedUser] = useState(null);

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Sidebar user list */}
            <div className="w-1/4 bg-white border-r shadow-lg">
                <ChatList onSelectUser={setSelectedUser} />
            </div>

            {/* Chat window */}
            <div className="w-3/4 flex-1 bg-gray-100">
                {selectedUser ? (
                    <ChatWindow user={selectedUser} />
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-400 text-xl">
                        Select a user to chat
                    </div>
                )}
            </div>
        </div>
    );
};

export default ChatRoom;
