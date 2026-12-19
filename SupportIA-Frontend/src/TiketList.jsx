import { useState, useEffect } from 'react';
import { io } from 'socket.io-client';

const token = localStorage.getItem('token');

const socket = io('http://localhost:3000', {
  auth: {
    token: token
  }
});

function TiketList() {
  const [listTikets, setListTikets] = useState([]);

  useEffect(() => {

    const handleReceiveTicket = (newTicket) => {
      setListTikets((prev) => [...prev, newTicket]);
    };

    socket.on('ChatRequest', handleReceiveTicket);

    fetch('http://localhost:3000/api/tikets', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Error en la petición');
        }
        return response.json();
      })
      .then((data) => setListTikets(data))
      .catch((error) => console.error('Error al cargar tickets:', error));

    return () => socket.off('ChatRequest', handleReceiveTicket);
  }, []);

  function handleCreateChat() {
    socket.emit('ChatRequest');
  }

  function handleAcceptChat(idTiket){
    console.log("boton funciona")
    socket.emit('CreateChat',idTiket);
  }

  return (
    <div className="flex flex-col gap-3 p-4 bg-[#121218] border border-[#232330] rounded-2xl w-full max-w-sm">
      <div className="flex items-center justify-between pb-2 border-b border-[#232330]">
        <h2 className="text-white text-base font-semibold">Tickets de Soporte</h2>
        <button
          onClick={handleCreateChat}
          className="flex items-center justify-center w-8 h-8 bg-[#232330] hover:bg-[#2e2e40] active:scale-95 text-white text-lg font-bold rounded-xl border border-[#2e2e40] transition-all shadow-md"
          title="Crear nuevo chat"
        >
          +
        </button>
      </div>

      <div className="flex flex-col gap-2 overflow-y-auto max-h-[70vh] pr-1">
        {listTikets?.map((tiket, index) => (
          <div
            key={tiket.id || index}
            className="flex items-center justify-between p-3 bg-[#16161f] hover:bg-[#232330] border border-[#232330] hover:border-[#2e2e40] rounded-xl cursor-pointer transition-all group"
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-white font-medium text-sm group-hover:text-blue-400 transition-colors">
                {tiket.username || 'Usuario Desconocido'}
              </span>
              <span className="text-xs text-gray-400">
                User ID: <span className="text-gray-200 font-mono">#{tiket.user_id || '?'}</span>
              </span>
            </div>

            <div className="bg-[#232330] group-hover:bg-[#2e2e40] px-2.5 py-1 rounded-lg border border-[#2e2e40] text-xs text-gray-300 font-mono">
              Ticket #{tiket.id || index + 1}
            </div>

            
            <button onClick={handleAcceptChat(tiket.id)}  >
            ---
            </button>


          </div>
        ))}
      </div>
    </div>
  );
}

export default TiketList;