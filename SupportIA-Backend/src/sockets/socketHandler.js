import { verifySocketToken } from '../middlewares/authMiddleware.js';
import db from '../config/db.js';

export const initSocket = (io) => {

  io.use(verifySocketToken);

  io.on('connection', (socket) => {
    console.log('Cliente conectado:', socket.id);

    socket.on('message', async (body) => {
      console.log('Mensaje recibido vía socket:', body);
      const sender = socket.id.slice(6);

      socket.broadcast.emit('message', {
        body,
        from: sender,
      });

      try {
        const query = 'INSERT INTO messages (body, sender) VALUES (?, ?)';
        await db.query(query, [body, sender]);
        console.log('Mensaje de socket guardado en BD con éxito');
      } catch (err) {
        console.error('Error al guardar mensaje desde socket:', err);
      }
    });

    socket.on('ChatRequest', async () => {
    const userId = socket.user.id; 

    try {

    const [result] = await db.query('INSERT INTO tiket (user_id) VALUES (?)', [userId]);

    io.emit('ChatRequest', {
      id: result.insertId,
      user_id: userId,
      username: socket.user.username
    });

    } catch (error) {
    console.error('Error al crear el ticket:', error);
    
    socket.emit('ticketError', { 
      message: 'No se pudo crear la solicitud de ayuda' 
    });

    }});

    socket.on('ChatCreate', async (idTiket) => {
      const userId = socket.user.id;
      try {
      
      
      const [newChat] = await db.query('INSERT INTO chats (user_id) VALUES (?)', [userId]);

      const [result] = await db.query('SELECT * FROM tiket WHERE id = ? ', [idTiket]);


      } catch (error) {
       console.log("falló:v");
      };
      })

    socket.on('disconnect', () => {
      console.log('Cliente desconectado:', socket.id);
    });
  });
};