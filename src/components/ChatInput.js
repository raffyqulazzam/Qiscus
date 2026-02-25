import React, { useState } from 'react';

function ChatInput() {
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!message.trim()) return;
        setMessage('');
    };

    return (
        <div className="bg-chat-input border-t border-slate-700/50 p-3 shrink-0">
            <form onSubmit={handleSubmit} className="flex items-end gap-2">
                <button
                    type="button"
                    className="p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-700/50 transition-colors shrink-0"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                    </svg>
                </button>

                <div className="flex-1 relative">
                    <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Type a message..."
                        className="w-full bg-slate-800/80 text-slate-100 text-sm rounded-xl px-4 py-3 border border-slate-700/50 focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/30 focus:outline-none placeholder-slate-500 transition-colors"
                    />
                </div>

                <button
                    type="button"
                    className="p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-700/50 transition-colors shrink-0"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </button>

                <button
                    type="submit"
                    className={`p-2.5 rounded-xl transition-all duration-200 shrink-0 ${message.trim()
                            ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 scale-100'
                            : 'bg-slate-700/50 text-slate-500 scale-95'
                        }`}
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                </button>
            </form>
        </div>
    );
}

export default ChatInput;
