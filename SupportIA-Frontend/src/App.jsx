import './App.css';
import { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import Chat from './Chat';
import Login from './Login';
import TiketList from './TiketList';

function App() {

  const [token, setToken] = useState(localStorage.getItem('token'));
  const [listChast, setlistChast] = useState(null);
  const [selectedChat, setSelectedChat] = useState(null);

  useEffect(()=>{
    if (token) {
      fetch('http://localhost:3000/api/chats', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      })
        .then(res => {
          
          if (res.status === 401 || res.status === 403) {
            localStorage.removeItem('token'); 
            setToken(null);                   
            throw new Error('Sesión expirada o inválida');
          }

          return res.json();
        })
      .then(data => {
        if (Array.isArray(data)) {
          setlistChast(data);
        } else {
          console.error('La respuesta no es una lista de chats:', data);
          setlistChast([]); 
        }
      })
      .catch(err => {
        console.error('Error al cargar chats:', err);
        setlistChast([]);
      });
  }
}, [token]);

 const changeChat = (indexChat) => {
    setSelectedChat(indexChat); 
    console.log("Chat seleccionado:", indexChat);
  };

  if (!token) {
    return <Login onLoginSuccess={(newToken) => setToken(newToken)} />;
  }

return (
    <div>
      <div className="flex w-full max-w-5xl h-[85vh] bg-[#16161f] border border-[#232330] rounded-2xl overflow-hidden shadow-2xl">
        <TiketList></TiketList>
        <div className="w-1/3 min-w-[260px] border-r border-[#232330] p-4 flex flex-col gap-2 overflow-y-auto bg-[#121218]">
          {listChast?.map((chat, index) => {
            return (
              <div  
                key={chat.id || index} 
                onClick={() => changeChat(index)}
                className="cursor-pointer p-2 hover:bg-[#232330] rounded transition-all"
              >
                <h2>chat nº {chat.id}</h2>
              </div>
            );
          })}
        </div>
        <div>
          {/* Aquí renderizarás los mensajes del chat seleccionado */}
        </div>
      </div>
    </div>
  );
}

export default App;