// Atividade 1

const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/mensagem', (req, res) => {
  try {
    const { nome, idade, time } = req.body;
    console.log(`Olá, ${nome}! Você tem ${idade} anos e torce para o ${time}!`)
    res.status(201).json({ result: `Dados recebidos com sucesso no servidor.` });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Ocorreu um erro ao processar a solicitação', errorMessage: error.message })
  }
})

app.listen(PORT, () => {
  console.log(`Servidor respondendo em: http://localhost:${PORT}`);
})