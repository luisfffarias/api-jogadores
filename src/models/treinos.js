const mongoose = require("mongoose");

const TreinoSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  data: Date,
  tipo: String,
  duracaoMin: Number,
  intensidade: String,
  sensacao: Number,
  observacoes: String
});

module.exports = mongoose.model("Treino", TreinoSchema);
