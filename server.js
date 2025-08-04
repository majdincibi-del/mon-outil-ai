const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.post('/generate-image', async (req, res) => {
  const prompt = req.body.prompt;

  const response = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      prompt,
      n: 1,
      size: "512x512"
    })
  });

  const data = await response.json();

  if (!data || !data.data || data.data.length === 0) {
    console.error("❌ OpenAI API response error:", data);
    return res.status(500).send({ error: "لم يتم توليد صورة. تحقق من المفتاح أو الوصف." });
  }

  res.send({ image_url: data.data[0].url });

});

app.listen(3000, () => console.log('🚀 Server running on http://localhost:3000'));
