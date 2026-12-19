import connection from '../config/db.js'
import jwt from 'jsonwebtoken'

export const login = async (req, res) =>{
    const {username,password} = req.body;
    console.log('Data user:',username);

    const consult = 'SELECT * FROM login WHERE username = ? AND password = ?';

    try{
        const [result] = await connection.query(consult, [username, password]);


            if(result.length> 0){
                const user = result[0];
                
                const token = jwt.sign(
                { id: user.id, username: user.username }, 
                "Stack", 
                { expiresIn: '7d' }
            );

                return res.send({token});
            }else{
                console.log('wrong user');
                return res.send({message: 'wrong user'})
            }

    } catch (e){
        console.log('Error en la consulta de login:', e);
        return res.status(500).json({ error: e.message });
    }

};