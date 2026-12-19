import db from '../config/db.js';

export const getTikets = async (req, res) => {
  try {
    const query = 'SELECT * FROM tiket';
    const [rows] = await db.query(query);

    res.status(200).json(rows);
  } catch (err) {
    console.error('Error al obtener todos los tickets:', err);
    res.status(500).json({ error: 'Error al obtener los datos' });
  }
};

export const saveTikets = async (req, res) => {

  try {

    const userId = req.user.id; 

    const query = 'INSERT INTO tiket (user_id) VALUES (?)';
    const [result] = await db.query(query, [userId]);

    res.status(201).json({ 
      message: 'Dato guardado con éxito', 
      id: result.insertId 
    });
  } catch (err) {
    console.error('Error al guardar ticket:', err);
    res.status(500).json({ error: 'Error al guardar los datos' });
  }
}
