import http from 'http';
import { Server as SocketServer } from 'socket.io';
import app from './app.js';
import { initSocket } from './sockets/socketHandler.js';

const server = http.createServer(app);

// Configuracion de Socket.io
const io = new SocketServer(server, {
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST']
  }
});

// Inicializar sockets
initSocket(io);

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});