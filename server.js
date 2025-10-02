// Atividade 2

const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

function validaNumeros(pNumUm, pNumDois, pNumTres) {
  try {
    if (isNaN(pNumUm) || isNaN(pNumDois) || isNaN(pNumTres)) {
      throw new Error("Os valores digitados são inválidos");
    } else {
      const numero1 = parseFloat(pNumUm);
      const numero2 = parseFloat(pNumDois);
      const numero3 = parseFloat(pNumTres)
      return { numero1, numero2, numero3 };
    }
  } catch (error) {
    throw new Error(error);

  }
}

app.post('/soma', (req, res) => {
  try {
    const { numUm, numDois, numTres } = req.body;
    const { numero1, numero2, numero3 } = validaNumeros(numUm, numDois, numTres)
    console.log(`O resultado da soma é: ${numero1+numero2+numero3}`)
    res.status(201).json({ result: `Dados recebidos com sucesso no servidor.` });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Ocorreu um erro ao processar a solicitação', errorMessage: error.message })
  }
})

app.listen(PORT, () => {
  console.log(`Servidor respondendo em: http://localhost:${PORT}`);
})