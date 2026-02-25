import React from 'react';

function ChatHeader({ room, onMenuClick }) {
    return (
        <div className="bg-chat-header border-b border-slate-700/50 px-4 py-3 flex items-center gap-3 shrink-0">
            <button
                onClick={onMenuClick}
                className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50 transition-colors"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>

            <div className="relative">
                <img
                    src={room.image_url}
                    alt={room.name}
                    className="w-10 h-10 rounded-xl object-cover ring-2 ring-slate-600/50"
                />
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 border-2 border-chat-header rounded-full" />
            </div>

            <div className="flex-1 min-w-0">
                <h1 className="text-white font-semibold text-sm truncate">{room.name}</h1>
                <p className="text-xs text-slate-400">
                    {room.participant.length} participants • <span className="text-emerald-400">Online</span>
                </p>
            </div>

            <div className="flex items-center gap-1">
                <button className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </button>
                <button className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                </button>
            </div>
        </div>
    );
}

export default ChatHeader;
