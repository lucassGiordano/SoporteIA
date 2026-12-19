import './App.css';
import { useState, useEffect } from 'react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:3000');

function Chat() {
  const [message, setMessage] = useState("");
  const [listMessages, setListMessages] = useState([]);

  useEffect(() => {
    socket.on('message', reciveMessage);

    fetch('http://localhost:3000/api/messages')
    .then(response => {
      if (!response.ok) {
        throw new Error('Error en la petición');
      }
      return response.json();
    })
    .then(data => setListMessages(data))
    .catch(error => console.error('Error:', error));

    return () => socket.off('message', reciveMessage);

  }, []);

  const reciveMessage = (message) => setListMessages((prev) => [...prev, message]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const newMessage = { body: message, from: 'Me' };
    reciveMessage(newMessage);
    socket.emit('message', message);
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-[#0d0d12] flex items-center justify-center p-4 font-sans">

      <div className="w-full max-w-lg bg-[#16161f] border border-[#232330] rounded-3xl p-6 shadow-2xl flex flex-col h-[600px]">
        
        <div className="flex items-center gap-3 pb-4 mb-2">
          <div className="w-11 h-11 rounded-full bg-[#826afb] text-white flex items-center justify-center font-semibold text-lg">
            A
          </div>
          <div>
            <h2 className="text-white font-medium text-base">Alex</h2>
            <p className="text-emerald-400 text-xs font-medium">Online now</p>
          </div>
        </div>


        <div className="flex-1 overflow-y-auto space-y-3 pr-1 my-2">
          {listMessages.map((msg, id) => {
            const isMe = msg.from === 'Me';
            return (
              <div
                key={id}
                className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[78%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    isMe
                      ? 'bg-[#826afb] text-white'
                      : 'bg-[#232330] text-slate-200'
                  }`}
                >
                  {msg.body}
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs text-slate-500 my-2">
          Replied by Support, not the bot
        </p>

  
        <form onSubmit={handleSubmit} className="flex gap-2 pt-2">
          <input
            type="text"
            placeholder="Escribe un mensaje..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1 bg-[#232330] text-slate-100 placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#826afb]"
          />
          <button
            type="submit"
            className="bg-[#826afb] hover:bg-[#7259ea] text-white font-medium px-5 py-3 rounded-xl text-sm transition-colors"
          >
            Enviar
          </button>
        </form>

      </div>
    </div>
  );
}

export default Chat;