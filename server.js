const express = require("express");
const cors = require("cors");
require("dotenv").config();
require("./src/config/database"); // Conexão MongoDB

const authRoutes = require("./src/routes/authRoutes");
const treinoRoutes = require("./src/routes/treinoRoutes");
const jogoRoutes = require("./src/routes/jogoRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/treinos", treinoRoutes);
app.use("/jogos", jogoRoutes);

app.get("/", (req, res) => {
  res.send("API Diário do Jogador Funcionando ⚽");
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Servidor rodando na porta " + port));
