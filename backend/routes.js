const express = require('express');
const router = express.Router();
const db = require('./db');

// Criar usuário
router.post('/register', (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Todos os campos são obrigatórios' });
    }

    const query = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
    db.query(query, [name, email, password], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: 'Erro ao cadastrar usuário' });
        }
        res.json({ message: 'Usuário cadastrado com sucesso', userId: result.insertId });
    });
});

// Listar todos os usuários
router.get('/users', (req, res) => {
    db.query('SELECT * FROM users', (err, results) => {
        if (err) return res.status(500).json({ message: 'Erro ao buscar usuários' });
        res.json(results);
    });
});

module.exports = router;
