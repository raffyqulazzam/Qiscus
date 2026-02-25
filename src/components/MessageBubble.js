import React, { useState } from 'react';

function MessageBubble({ comment, isMine, sender, isFirst }) {
    const [imageExpanded, setImageExpanded] = useState(false);

    const formatTime = (timestamp) => {
        if (!timestamp) return '';
        const date = new Date(timestamp);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const formatFileSize = (bytes) => {
        if (!bytes) return '';
        if (bytes < 1024) return `${bytes} B`;
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
        return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    };

    const getInitialColor = () => {
        if (!sender) return 'from-slate-500 to-gray-600';
        switch (sender.role) {
            case 0: return 'from-rose-500 to-pink-600';
            case 1: return 'from-primary-500 to-blue-600';
            case 2: return 'from-emerald-500 to-teal-600';
            default: return 'from-slate-500 to-gray-600';
        }
    };

    const renderContent = () => {
        switch (comment.type) {
            case 'image':
                return renderImage();
            case 'video':
                return renderVideo();
            case 'file_attachment':
                return renderFile();
            default:
                return renderText();
        }
    };

    const renderText = () => (
        <p className="text-sm leading-relaxed break-words">{comment.message}</p>
    );

    const renderImage = () => (
        <div className="space-y-2">
            {comment.message && (
                <p className="text-sm leading-relaxed break-words">{comment.message}</p>
            )}
            <div
                className="relative rounded-xl overflow-hidden cursor-pointer group"
                onClick={() => setImageExpanded(true)}
            >
                <img
                    src={comment.payload.url}
                    alt={comment.payload.caption || comment.payload.file_name}
                    className="w-full max-w-xs rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    <svg
                        className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-lg"
                        fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                </div>
            </div>
            {comment.payload.caption && (
                <p className={`text-xs ${isMine ? 'text-blue-200' : 'text-slate-400'} italic`}>
                    {comment.payload.caption}
                </p>
            )}

            {imageExpanded && (
                <div
                    className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
                    onClick={() => setImageExpanded(false)}
                >
                    <button
                        className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                        onClick={() => setImageExpanded(false)}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                    <img
                        src={comment.payload.url}
                        alt={comment.payload.caption || ''}
                        className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}
        </div>
    );

    const renderVideo = () => (
        <div className="space-y-2">
            {comment.message && (
                <p className="text-sm leading-relaxed break-words">{comment.message}</p>
            )}
            <div className="rounded-xl overflow-hidden max-w-xs">
                <video
                    controls
                    preload="metadata"
                    className="w-full rounded-xl"
                    poster={comment.payload.thumbnail_url}
                >
                    <source src={comment.payload.url} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            </div>
            {comment.payload.caption && (
                <p className={`text-xs ${isMine ? 'text-blue-200' : 'text-slate-400'} italic`}>
                    {comment.payload.caption}
                </p>
            )}
        </div>
    );

    const renderFile = () => (
        <div className="space-y-2">
            {comment.message && (
                <p className="text-sm leading-relaxed break-words">{comment.message}</p>
            )}
            <a
                href={comment.payload.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-3 p-3 rounded-xl border transition-colors ${isMine
                        ? 'border-blue-400/30 bg-blue-600/20 hover:bg-blue-600/30'
                        : 'border-slate-600/50 bg-slate-700/50 hover:bg-slate-700/70'
                    }`}
            >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${isMine ? 'bg-blue-500/30' : 'bg-red-500/20'
                    }`}>
                    <svg className={`w-5 h-5 ${isMine ? 'text-blue-200' : 'text-red-400'}`} fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm-1 1.5L18.5 9H13V3.5zM6 20V4h5v7h7v9H6z" />
                        <path d="M8 14h2v2H8zm0 3h2v2H8zm3-3h5v1h-5zm0 3h5v1h-5z" />
                    </svg>
                </div>
                <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate ${isMine ? 'text-blue-100' : 'text-slate-200'}`}>
                        {comment.payload.file_name}
                    </p>
                    <p className={`text-xs ${isMine ? 'text-blue-300' : 'text-slate-400'}`}>
                        {formatFileSize(comment.payload.size)} • PDF
                    </p>
                </div>
                <svg className={`w-5 h-5 shrink-0 ${isMine ? 'text-blue-300' : 'text-slate-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
            </a>
        </div>
    );

    return (
        <div className={`flex ${isMine ? 'justify-end' : 'justify-start'} ${isFirst ? 'mt-3' : 'mt-0.5'}`}>
            <div className={`flex gap-2 max-w-[85%] md:max-w-[65%] ${isMine ? 'flex-row-reverse' : 'flex-row'}`}>
                {isFirst ? (
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${getInitialColor()} flex items-center justify-center text-white text-xs font-bold shrink-0 mt-1 shadow-lg`}>
                        {sender?.name?.charAt(0).toUpperCase() || '?'}
                    </div>
                ) : (
                    <div className="w-8 shrink-0" />
                )}

                <div>
                    {isFirst && !isMine && (
                        <p className="text-xs font-semibold text-slate-400 mb-1 px-1">
                            {sender?.name || 'Unknown'}
                        </p>
                    )}

                    <div
                        className={`
              px-3.5 py-2.5 rounded-2xl
              ${isMine
                                ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white rounded-tr-md'
                                : 'bg-chat-theirs text-slate-100 rounded-tl-md'
                            }
              ${!isFirst && isMine ? 'rounded-tr-2xl' : ''}
              ${!isFirst && !isMine ? 'rounded-tl-2xl' : ''}
              shadow-sm
            `}
                    >
                        {renderContent()}

                        <div className={`flex items-center gap-1 mt-1.5 ${isMine ? 'justify-end' : 'justify-start'}`}>
                            <span className={`text-[10px] ${isMine ? 'text-blue-200/70' : 'text-slate-500'}`}>
                                {formatTime(comment.timestamp)}
                            </span>
                            {isMine && (
                                <svg className="w-3.5 h-3.5 text-blue-200/70" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M18 7l-1.41-1.41-6.34 6.34 1.41 1.41L18 7zm4.24-1.41L11.66 16.17 7.48 12l-1.41 1.41L11.66 19l12-12-1.42-1.41zM.41 13.41L6 19l1.41-1.41L1.83 12 .41 13.41z" />
                                </svg>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MessageBubble;
