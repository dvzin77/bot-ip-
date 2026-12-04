const express = require('express');
const axios = require('axios');
const app = express();
const porta = process.env.PORT || 3000;

// ✅ COLOQUE SUA URL DO WEBHOOK AQUI ABAIXO
const WEBHOOK_URL = 'https://discord.com/api/webhooks/1578482128751173755/0cMgh-o3eLoUyk3TGVYknWcN0YJfpatDsHoTT4caJ_F4XZCDZ_Jgr5o3B_x-K1gvMsIP';

app.get('/', (req, res) => {
  res.send('✅ Servidor funcionando!');
});

app.get('/r/:nome', async (req, res) => {
  const nome = req.params.nome;
  
  try {
    // Envia mensagem para o Discord
    await axios.post(WEBHOOK_URL, {
      content: `🔔 **${nome}** clicou no link!`
    });
    res.send(`✅ Olá ${nome}! Notificação enviada! 🎉`);
  } catch (erro) {
    console.log(erro);
    res.send(`⚠️ Olá ${nome}, mas não consegui enviar a mensagem.`);
  }
});

app.listen(porta, () => {
  console.log('🚀 Servidor rodando na porta ' + porta);
});
