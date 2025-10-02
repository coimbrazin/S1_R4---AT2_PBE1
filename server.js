// Atividade 1

const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/produtos', (req, res) => {
  try {
    // Forma 1 - Desestruturação
    // const { id, descricao, valor } = req.body.dadosProduto;
    // const { nome, cpf } = req.body.dadosCliente;
    // console.log(id, descricao, valor)
    // console.log(nome, cpf)
    
    res.status(201).json({ result: `Dados recebidos com sucesso no servidor.` });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Ocorreu um erro ao processar a solicitação', errorMessage: error.message })
  }
})

app.listen(PORT, () => {
  console.log(`Servidor respondendo em: http://localhost:${PORT}`);
})