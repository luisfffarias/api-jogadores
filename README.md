 API Jogadores — RESTful API com Node.js, Express e MongoDB

Uma API completa para gerenciamento de usuários, treinos e jogos, construída com Node.js, Express, MongoDB e autenticação JWT.

---

##  Tecnologias Utilizadas

- Node.js  
- Express.js  
- MongoDB + Mongoose  
- JWT (JSON Web Token)  
- Swagger UI / OpenAPI  
- Dotenv  
- CORS  
- Nodemon  

---

##  Estrutura do Projeto

```
api-jogadores/
│
├── src/
│ ├── config/
│ │ └── database.js
│ │
│ ├── controllers/
│ │ ├── authController.js
│ │ ├── treinoController.js
│ │ └── jogoController.js
│ │
│ ├── middleware/
│ │ └── authMiddleware.js
│ │
│ ├── models/
│ │ ├── Usuario.js
│ │ ├── Treino.js
│ │ └── Jogo.js
│ │
│ └── routes/
│ ├── authRoutes.js
│ ├── treinoRoutes.js
│ └── jogoRoutes.js
│
├── swagger/
│ └── swagger.js
│
├── .env
├── package.json
├── server.js
└── README.md

```
---

##  Como Rodar o Projeto

### 1️⃣ Clonar o repositório
```
git clone https://github.com/luisfffarias/api-jogadores.git
cd api-jogadores
```
2️⃣ Instalar dependências
```
npm install
```
3️⃣ Criar arquivo .env
```
PORT=3000
MONGO_URI=mongodb+srv://...
JWT_SECRET=minha_chave_secreta
```
4️⃣ Rodar o servidor
```
npm run dev
```

A API estará disponível em:
```
http://localhost:3000
```

---

## Endpoints Principais

##  Autenticação

| Método | Rota | Descrição |
| :---: | :---: | :--- |
| POST | /auth/register | Registrar usuário |
| POST | /auth/login | Fazer login e receber token |


##  Treinos

| Método | Rota | Descrição |
| :---: | :---: | :--- |
| POST | /treinos | Criar treino |
| GET | /treinos | Listar treinos |
| PUT | /treinos/:id | Atualizar treino |
| DELETE | /treinos/:id | Remover treino |



##  Jogos

| Método | Rota | Descrição |
| :---: | :---: | :--- |
| POST | /jogos | Registrar jogo |
| GET | /jogos | Listar jogos |
| PUT | /jogos/:id | Atualizar jogo |
| DELETE | /jogos/:id | Deletar jogo |

## Autenticação JWT

Rotas protegidas exigem o header:
```
Authorization: Bearer SEU_TOKEN_AQUI
```

---

## Desenvolvido Por: 
- Luis Fernando França Farias
- Douglas Barbosa de Oliveira
- Ryan Pereira da Mota
- Lucas Casagrande Silva
