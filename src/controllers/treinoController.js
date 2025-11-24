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

// --- PUT: Atualizar Treino ---
exports.atualizar = async (req, res) => {
  const { id } = req.params;
  const novosDados = req.body;

  try {
    const treinoAtualizado = await Treino.findOneAndUpdate(
      { _id: id, userId: req.userId }, // Busca por ID do treino E ID do usuário
      novosDados,
      { new: true }
    );

    if (!treinoAtualizado) {
      return res.status(404).json({ error: "Treino não encontrado ou acesso negado" });
    }

    res.json(treinoAtualizado);
  } catch (err) {
    res.status(400).json({ error: "Erro ao atualizar treino" });
  }
};

// --- DELETE: Deletar Treino ---
exports.deletar = async (req, res) => {
  const { id } = req.params;

  try {
    const treinoDeletado = await Treino.findOneAndDelete({
      _id: id,
      userId: req.userId // Busca por ID do treino E ID do usuário
    });

    if (!treinoDeletado) {
      return res.status(404).json({ error: "Treino não encontrado ou acesso negado" });
    }

    res.status(204).send(); // Sucesso sem conteúdo
  } catch (err) {
    res.status(500).json({ error: "Erro ao deletar treino" });
  }
};