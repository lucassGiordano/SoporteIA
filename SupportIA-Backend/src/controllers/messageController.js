import db from '../config/db.js';

// Guardar mensaje HTTP
export const saveMessage = async (req, res) => {
  const { body, from } = req.body;
  console.log('Data saved:', body, from);

  try {
    const query = 'INSERT INTO messages (body, `from`) VALUES (?, ?)';
    const [result] = await db.query(query, [body, from]);

    res.status(201).json({ 
      message: 'Dato guardado con éxito', 
      id: result.insertId 
    });
  } catch (err) {
    console.error('Error al guardar mensaje:', err);
    res.status(500).json({ error: 'Error al guardar los datos' });
  }
};

// Obtener todos los mensajes
export const getMessages = async (req, res) => {
  try {
    const query = 'SELECT * FROM messages ORDER BY id ASC';
    const [rows] = await db.query(query);

    res.status(200).json(rows);
  } catch (err) {
    console.error('Error al obtener mensajes:', err);
    res.status(500).json({ error: 'Error al obtener los mensajes' });
  }
};