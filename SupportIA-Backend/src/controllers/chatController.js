import db from '../config/db.js';

export const getChatsByUserId = async (req, res) => {
  const userId = req.user.id;

  try {
    const query = 'SELECT * FROM chats WHERE user_id = ? ORDER BY id ASC';
    const [rows] = await db.query(query, [userId]);

    res.status(200).json(rows);
  } catch (err) {
    console.error('Error exacto en backend:', err);
    res.status(500).json({ error: 'Error al obtener los chats' });
  }
};

export const createChat = async (req, res) => {
  const userId = req.user.id;

  try {
    const query = 'INSERT INTO chats (user_id) VALUES (?)';
    
    const [result] = await db.query(query, [userId]);

    res.status(201).json({
      message: 'Chat creado con éxito',
      chatId: result.insertId,
      user_id: userId
    });
  } catch (err) {
    console.error('Error exacto en backend:', err);
    res.status(500).json({ error: 'Error al Crear El Chat' });
  }
};