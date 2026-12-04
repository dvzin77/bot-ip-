const express = require('express');
const app = express();
const porta = process.env.PORT || 3000;

// ✅ Rota principal
app.get('/', (req, res) => {
  res.send('✅ Servidor funcionando!');
});

// ✅ Rota /r/
app.get('/r/:nome', (req, res) => {
  const nome = req.params.nome;
  console.log(nome + ' clicou no link!');
  res.send('✅ Olá ' + nome + '! Funcionou! 🎉');
});

app.listen(porta, () => {
  console.log('🚀 Servidor rodando na porta ' + porta);
});
