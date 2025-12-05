import mysql from 'mysql2/promise';

export const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', 
    database: 'voleibol_club'
});

console.log("Base de datos conectada correctamente 🎉");
