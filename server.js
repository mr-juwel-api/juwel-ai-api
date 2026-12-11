const express = require("express");
const app = express();

app.get("/api/ai", async (req, res) => {
  const { q, key } = req.query;
  if (!process.env.MY_KEY || key !== process.env.MY_KEY)
    return res.status(401).json({ error: "ভুল key" });
  if (!q) return res.status(400).json({ error: "q দিন" });

  try {
    const r = await fetch("https://apihub.agnes-ai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.AGNES_API_KEY}`
      },
      body: JSON.stringify({
        model: "agnes-2.5-flash",
        messages: [{ role: "user", content: q }]
      })
    });
    const data = await r.json();
    if (!r.ok) return res.status(r.status).json({ error: data });
    res.json({ author: "MR JUWEL", reply: data.choices[0].message.content });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(process.env.PORT || 3000);
