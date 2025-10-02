// Atividade 3

const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

function verificarLogin(pUsuario, pSenha) {
  try {
    if (pUsuario === "admin" && pSenha === 1234)
      return "Login efetuado com sucesso!"
    else {
      throw new Error("Usuário ou senha incorretos, tente novamente!");
    }
  } catch (error) {
    throw new Error(error);
  }
}

app.post('/login', (req, res) => {
  try {
    const { usuario, senha } = req.body;
    const resultado = verificarLogin(usuario, senha)
    console.log(resultado)
    res.status(201).json({ result: `Dados recebidos com sucesso no servidor.` });
  } catch (error) {
    console.error(error);
    res.status(500).json({ errorMessage: error.message })
  }
})

app.listen(PORT, () => {
  console.log(`Servidor respondendo em: http://localhost:${PORT}`);
})