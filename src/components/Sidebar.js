import React from 'react';

function Sidebar({ room, onClose }) {
    const getRoleBadge = (role) => {
        switch (role) {
            case 0:
                return { label: 'Admin', color: 'bg-rose-500/20 text-rose-300 border border-rose-500/30' };
            case 1:
                return { label: 'Agent', color: 'bg-primary-500/20 text-primary-300 border border-primary-500/30' };
            case 2:
                return { label: 'Customer', color: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' };
            default:
                return { label: 'Member', color: 'bg-slate-500/20 text-slate-300 border border-slate-500/30' };
        }
    };

    const getInitialColor = (role) => {
        switch (role) {
            case 0: return 'from-rose-500 to-pink-600';
            case 1: return 'from-primary-500 to-blue-600';
            case 2: return 'from-emerald-500 to-teal-600';
            default: return 'from-slate-500 to-gray-600';
        }
    };

    return (
        <div className="w-72 h-full bg-chat-sidebar flex flex-col border-r border-slate-700/50">
            <div className="p-5 border-b border-slate-700/50">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
                        Conversation
                    </h2>
                    <button
                        onClick={onClose}
                        className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative">
                        <img
                            src={room.image_url}
                            alt={room.name}
                            className="w-12 h-12 rounded-xl object-cover ring-2 ring-primary-500/30"
                        />
                        <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-400 border-2 border-chat-sidebar rounded-full" />
                    </div>
                    <div>
                        <h3 className="text-white font-semibold text-sm">{room.name}</h3>
                        <p className="text-xs text-slate-400">Room #{room.id}</p>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-1">
                    Participants ({room.participant.length})
                </h3>
                <div className="space-y-1">
                    {room.participant.map((p) => {
                        const badge = getRoleBadge(p.role);
                        const initialColor = getInitialColor(p.role);
                        return (
                            <div
                                key={p.id}
                                className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-chat-hover transition-colors group"
                            >
                                <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${initialColor} flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                                    {p.name.charAt(0).toUpperCase()}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-slate-200 truncate">
                                        {p.name}
                                    </p>
                                    <span className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full mt-0.5 ${badge.color}`}>
                                        {badge.label}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="p-4 border-t border-slate-700/50">
                <div className="text-center">
                    <p className="text-[10px] text-slate-600 font-medium">Powered by Qiscus</p>
                </div>
            </div>
        </div>
    );
}

export default Sidebar;
