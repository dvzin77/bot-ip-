const express = require('express');
const axios = require('axios');
const app = express();

const WEBHOOK_URL = 'https://discord.com/api/webhooks/1578489394514493673/I0pGISOmhmep7SRIJEuGOTVWxOd4J1cziMguYZ0_T-cZEz_-RJMITfsKYVruOXg0RH7A';
const DESTINO = 'https://github.com';

app.get('/r/:id', async (req, res) => {
  let ip = req.headers['x-forwarded-for']?.split(',')[0] || req.socket.remoteAddress;
  const ua = req.headers['user-agent'];

  let geo = {};
  try {
    const r = await axios.get(`http://ip-api.com/json/${ip}?fields=status,country,regionName,city,isp,lat,lon`);
    if (r.data.status === 'success') geo = r.data;
  } catch (e) {}

  await axios.post(WEBHOOK_URL, {
    embeds: [{
      title: '🎯 Novo clique',
      color: 0x00ff00,
      fields: [
        { name: 'IP', value: ip || 'N/A', inline: true },
        { name: 'País', value: geo.country || 'N/A', inline: true },
        { name: 'Cidade', value: geo.city || 'N/A', inline: true },
        { name: 'Região', value: geo.regionName || 'N/A', inline: true },
        { name: 'ISP', value: geo.isp || 'N/A', inline: true },
        { name: 'Coords', value: geo.lat ? `${geo.lat}, ${geo.lon}` : 'N/A', inline: true },
        { name: 'Navegador', value: `\`${(ua || 'N/A').slice(0, 200)}\`` }
      ],
      timestamp: new Date().toISOString()
    }]
  }).catch(() => {});

  res.redirect(DESTINO);
});

app.listen(process.env.PORT || 3000, () => console.log('Rodando'));
