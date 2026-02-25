import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';

function MessageList({ comments, participants, currentUser }) {
    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [comments]);

    const getParticipant = (senderId) => {
        return participants.find((p) => p.id === senderId);
    };

    const groupedMessages = [];
    comments.forEach((comment, idx) => {
        const prev = idx > 0 ? comments[idx - 1] : null;
        const isFirst = !prev || prev.sender !== comment.sender;
        groupedMessages.push({ ...comment, isFirst });
    });

    return (
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1 bg-chat-bg">
            <div className="flex items-center justify-center mb-4">
                <div className="bg-slate-800/80 text-slate-400 text-[11px] font-medium px-4 py-1.5 rounded-full border border-slate-700/50 backdrop-blur-sm">
                    Today
                </div>
            </div>

            {groupedMessages.map((comment) => {
                const isMine = comment.sender === currentUser;
                const participant = getParticipant(comment.sender);

                return (
                    <MessageBubble
                        key={comment.id}
                        comment={comment}
                        isMine={isMine}
                        sender={participant}
                        isFirst={comment.isFirst}
                    />
                );
            })}

            <div ref={bottomRef} />
        </div>
    );
}

export default MessageList;
