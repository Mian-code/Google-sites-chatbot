const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors({ origin: process.env.ALLOWED_ORIGIN || '*' }));
app.use(express.json());

app.post('/api/chat', async (req, res) => {
  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'openrouter/free',
        messages: [{ role: 'user', content: req.body.message }],
      }),
    });
    const data = await response.json();
    res.json({ reply: data.choices?.[0]?.message?.content || 'No response' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = app;
