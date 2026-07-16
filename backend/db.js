const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',         // seu usuário do MySQL
    port: '3306',         // porta da conexão
    password: '',    // sua senha do MySQL
    database: 'user_db'   // nome do banco que vamos criar
});

connection.connect(err => {
    if (err) {
        console.error('Erro ao conectar ao MySQL:', err);
        return;
    }
    console.log('Conectado ao MySQL');
});

module.exports = connection;
