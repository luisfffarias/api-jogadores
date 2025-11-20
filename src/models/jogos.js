const mongoose = require("mongoose");

const JogoSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  data: Date,
  adversario: String,
  tipo: String,
  resultado: String,
  gols: Number,
  assistencias: Number,
  nota: Number,
  sensacao: Number,
  comentarios: String
});

module.exports = mongoose.model("Jogo", JogoSchema);
