import jwt from 'jsonwebtoken';

export const verifyToken = (req, res, next) => {

  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Acceso denegado: Token requerido' });
  }

  try {

    const decoded = jwt.verify(token, "Stack");
    req.user = decoded; 
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Token inválido o expirado' });
  }
};

// Para WebSockets
export const verifySocketToken = (socket, next) => {

  const token = socket.handshake.auth?.token;

  if (!token) {
    return next(new Error('Acceso denegado: Token requerido'));
  }

  try {
    const decoded = jwt.verify(token, "Stack");
    socket.user = decoded;
    next();
  } catch (error) {
    return next(new Error('Token inválido o expirado'));
  }
};