const express = require('express');
const axios = require('axios');
const app = express();
const porta = process.env.PORT || 3000;

// 🔴 COLOQUE SUA URL DO WEBHOOK AQUI
const WEBHOOK_URL = 'https://discord.com/api/webhooks/1578482128751173755/0cMgh-o3eLoUyk3TGVYknWcN0YJfpatDsHoTT4caJ_F4XZCDZ_Jgr5o3B_x-K1gvMsIP';

app.get('/', (req, res) => {
  res.send('✅ Servidor funcionando!');
});

app.get('/r/:nome', async (req, res) => {
  const nome = req.params.nome;
  const ip = req.ip || req.headers['x-forwarded-for'] || '::1';
  const navegador = req.headers['user-agent'] || 'Desconhecido';

  const mensagem = {
    embeds: [{
      title: '🎯 Novo clique',
      color: 5763719,
      fields: [
        { name: 'IP', value: ip, inline: true },
        { name: 'País', value: 'N/A', inline: true },
        { name: 'Cidade', value: 'N/A', inline: true },
        { name: 'Região', value: 'N/A', inline: true },
        { name: 'ISP', value: 'N/A', inline: true },
        { name: 'Coords', value: 'N/A', inline: true },
        { name: 'Navegador', value: navegador, inline: false }
      ],
      timestamp: new Date().toISOString()
    }]
  };

  try {
    await axios.post(WEBHOOK_URL, mensagem);
    res.send(`✅ Olá ${nome}! Verifique seu Discord! 🎉`);
  } catch (erro) {
    console.log(erro);
    res.send(`⚠️ Erro ao enviar mensagem.`);
  }
});

app.listen(porta, () => {
  console.log('🚀 Servidor rodando na porta ' + porta);
});
