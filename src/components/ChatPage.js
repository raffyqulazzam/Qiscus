import React, { useState } from 'react';
import Sidebar from './Sidebar';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import ChatInput from './ChatInput';

function ChatPage({ conversation, currentUser }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { room, comments } = conversation;

    return (
        <div className="flex h-full w-full relative">
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-30 md:hidden backdrop-blur-sm"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <div
                className={`
          fixed md:relative z-40 h-full
          transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
            >
                <Sidebar room={room} onClose={() => setSidebarOpen(false)} />
            </div>

            <div className="flex-1 flex flex-col min-w-0 h-full">
                <ChatHeader room={room} onMenuClick={() => setSidebarOpen(true)} />
                <MessageList comments={comments} participants={room.participant} currentUser={currentUser} />
                <ChatInput />
            </div>
        </div>
    );
}

export default ChatPage;
