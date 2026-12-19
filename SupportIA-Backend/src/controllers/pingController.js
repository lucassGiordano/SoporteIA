import db from '../config/db.js'


const connection = db;

export const ping = (req,res)=>{
    const consult = 'SELECT * FROM login';

    try{
        connection.query(consult, (err,results)=>{
        console.log(results);
        res.json(results);
    })}catch(e){
        
    }

    res.send('ping test');
} 