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
  
  // ✅ Pega o IP real corretamente
  let ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '';
  ip = ip.split(',')[0].trim(); // pega só o primeiro IP
  if (ip === '::1' || ip === '::ffff:127.0.0.1') ip = '127.0.0.1';

  const navegador = req.headers['user-agent'] || 'Desconhecido';

  // 🌐 Busca dados de localização
  let dadosGeo = {
    country: 'N/A',
    city: 'N/A',
    region: 'N/A',
    org: 'N/A',
    lat: 'N/A',
    lon: 'N/A'
  };

  try {
    // Só busca geolocalização se não for IP local
    if (ip !== '127.0.0.1' && ip !== '::1') {
      const resposta = await axios.get(`https://ipapi.co/${ip}/json/`);
      if (resposta.data) {
        dadosGeo.country = resposta.data.country_name || 'N/A';
        dadosGeo.city = resposta.data.city || 'N/A';
        dadosGeo.region = resposta.data.region || 'N/A';
        dadosGeo.org = resposta.data.org || 'N/A';
        dadosGeo.lat = resposta.data.latitude || 'N/A';
        dadosGeo.lon = resposta.data.longitude || 'N/A';
      }
    }
  } catch (erro) {
    console.log('Erro ao buscar localização:', erro.message);
  }

  const mensagem = {
    embeds: [{
      title: '🎯 Novo clique',
      color: 5763719,
      fields: [
        { name: 'IP', value: ip, inline: true },
        { name: 'País', value: dadosGeo.country, inline: true },
        { name: 'Cidade', value: dadosGeo.city, inline: true },
        { name: 'Região', value: dadosGeo.region, inline: true },
        { name: 'ISP', value: dadosGeo.org, inline: true },
        { name: 'Coords', value: dadosGeo.lat !== 'N/A' ? `${dadosGeo.lat}, ${dadosGeo.lon}` : 'N/A', inline: true },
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
