const User = require("../models/usuarios");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { nome, email, senha } = req.body;

    const hashed = await bcrypt.hash(senha, 10);

    const novoUser = await User.create({
      nome,
      email,
      senha: hashed
    });

    res.json({ message: "Usuário criado", user: novoUser });
  } catch (error) {
    res.status(400).json({ error: "Erro ao registrar usuário" });
  }
};

exports.login = async (req, res) => {
  const { email, senha } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: "Usuário não encontrado" });

  const senhaOk = await bcrypt.compare(senha, user.senha);
  if (!senhaOk) return res.status(401).json({ message: "Senha incorreta" });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  res.json({ token, user });
};
