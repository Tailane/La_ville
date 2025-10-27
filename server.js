const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Simulando usuários cadastrados
const usuarios = [
  { email: "teste@email.com", senha: "123456" },
  { email: "cliente@laville.com", senha: "hamburguer" },
];

// Rota de login
app.post("/login", (req, res) => {
  const { email, senha } = req.body;

  const usuario = usuarios.find(
    (u) => u.email === email && u.senha === senha
  );

  if (usuario) {
    res.json({ success: true, message: "Login realizado com sucesso!" });
  } else {
    res.status(401).json({ success: false, message: "Email ou senha incorretos!" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
