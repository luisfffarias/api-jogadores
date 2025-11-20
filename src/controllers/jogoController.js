const Jogo = require("../models/jogos");

exports.registrar = async (req, res) => {
  try {
    const jogo = await Jogo.create({
      ...req.body,
      userId: req.userId
    });

    res.json(jogo);
  } catch (err) {
    res.status(400).json({ error: "Erro ao registrar jogo" });
  }
};

exports.listar = async (req, res) => {
  const jogos = await Jogo.find({ userId: req.userId }).sort({ data: -1 });
  res.json(jogos);
};
