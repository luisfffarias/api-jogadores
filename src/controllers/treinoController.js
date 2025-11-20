const Treino = require("../models/treinos");

exports.registrar = async (req, res) => {
  try {
    const treino = await Treino.create({
      ...req.body,
      userId: req.userId
    });

    res.json(treino);
  } catch (err) {
    res.status(400).json({ error: "Erro ao registrar treino" });
  }
};

exports.listar = async (req, res) => {
  const treinos = await Treino.find({ userId: req.userId }).sort({ data: -1 });
  res.json(treinos);
};
