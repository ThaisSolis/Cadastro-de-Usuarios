# Site de Cadastro de Usuários

Este é um projeto simples para treinar frontend, backend e banco de dados juntos.  
Ele permite cadastrar usuários com nome, email e senha, salvar no MySQL e visualizar os registros.

O projeto é ideal para estudos, testes com Postman, e para treinar lógica de APIs e conexão com banco de dados.

---

## Estrutura do projeto

CADASTROS/
│
├─ backend/
│   ├─ server.js       -> Arquivo principal do servidor Node.js
│   ├─ db.js           -> Configuração da conexão com o banco MySQL
│   └─ routes.js       -> Rotas da API (ex.: registrar usuário, listar usuários)
│
└─ frontend/
    ├─ index.html      -> Interface do site (formulário de cadastro)
    ├─ script.js       -> Lógica do frontend, comunicação com backend via fetch
    └─ style.css       -> Estilo do site

---


---

## Tecnologias usadas

- Frontend: HTML, CSS, JavaScript  
- Backend: Node.js, Express  
- Banco de dados: MySQL (usando MySQL Workbench)  
- Teste de API: Postman  

---

## Como rodar

## 1. Banco de dados

No MySQL Workbench:

sql
CREATE DATABASE user_db;
USE user_db;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);


# BACKEND

1. Entre na pasta do backend:
cd CADASTROS/backend

2. Instale dependencias (se não tiver feito)
npm install express mysql2 body-parser cors

3. Verifique se db.js tem seu usuário e senha corretos do MySQL, ou se não tiver (no caso deste teste, não coloquei)

4. Rode o servidor:
node server.js

Deve aparecer:
Servidor rodando em http://localhost:3000
Conectado ao MySQL


---

## Frontend

1. Abra o arquivo index.html no navegador

2. Preencha o formulário e clique em cadastrar

3. A mensagem de confirmação aparecerá e os dados serão salvos no MySQL.

Voce pode conferir no banco:
SELECT * FROM users;

---

## Testando a API no Postman

POST/api/register - criar usuário7URL: http://localhost:3000/api/register
Método: POST
Body - raw - JSON:

{
  "name": "Thais",
  "email": "thais@example.com",
  "password": "123456"
}

GET/api/users - listar usuários
URL: http://localhost:3000/api/users
Método: GET
Retorna todos os usuários cadastrados

---

## Fluxo do sistema

1. Usuário preenche formulário no frontend.
2. script.js envia os dados para o backend via fetch.
3. Backend (routes.js) insere os dados no MySQL (db.js).
4. Backend retorna mensagem de sucesso.
5. Frontend mostra a mensagem ao usuário.
6. É possível testar a API isoladamente usando Postman

---

## Possíveis erros comuns

ER_ACCESS_DENIED_ERROR: senha/usuário do MySQL incorretos ou se não houver senha cadastrada no DB → conferir db.js.
Invalid protocol: post http no Postman → não escrever “post” na URL, selecionar método POST no menu.

---

