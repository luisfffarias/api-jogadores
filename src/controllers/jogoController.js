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

// --- PUT: Atualizar Jogo ---
exports.atualizar = async (req, res) => {
  const { id } = req.params;
  const novosDados = req.body;

  try {
    const jogoAtualizado = await Jogo.findOneAndUpdate(
      { _id: id, userId: req.userId },
      novosDados,
      { new: true }
    );

    if (!jogoAtualizado) {
      return res.status(404).json({ error: "Jogo não encontrado ou acesso negado" });
    }

    res.json(jogoAtualizado);
  } catch (err) {
    res.status(400).json({ error: "Erro ao atualizar jogo" });
  }
};

// --- DELETE: Deletar Jogo ---
exports.deletar = async (req, res) => {
  const { id } = req.params;

  try {
    const jogoDeletado = await Jogo.findOneAndDelete({
      _id: id,
      userId: req.userId
    });

    if (!jogoDeletado) {
      return res.status(404).json({ error: "Jogo não encontrado ou acesso negado" });
    }

    res.status(204).send(); // 204 No Content para deleção bem-sucedida
  } catch (err) {
    res.status(500).json({ error: "Erro ao deletar jogo" });
  }
};