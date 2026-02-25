import React, { useState, useEffect } from 'react';
import ChatPage from './components/ChatPage';
import extendedMessages from './data/chat_response_extended.json';

const API_URL =
  'https://gist.githubusercontent.com/asharijuang/23745f3132fa30e666db68d2bf574e4a/raw/5d556dbb9c2aea9fdf3e1ec96e45f62a88cea7b6/chat_response.json';

function App() {
  const [room, setRoom] = useState(null);
  const [originalComments, setOriginalComments] = useState([]);
  const [extraComments] = useState(extendedMessages);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then((data) => {
        const conversation = data.results[0];
        setRoom(conversation.room);
        setOriginalComments(conversation.comments);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-screen bg-chat-bg flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-400 text-sm">Loading conversation...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen w-screen bg-chat-bg flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 text-sm mb-2">Failed to load conversation</p>
          <p className="text-slate-500 text-xs">{error}</p>
        </div>
      </div>
    );
  }

  const allComments = [...originalComments, ...extraComments];

  return (
    <div className="h-screen w-screen overflow-hidden bg-chat-bg">
      <ChatPage
        conversation={{ room, comments: allComments }}
        currentUser="agent@mail.com"
      />
    </div>
  );
}

export default App;
