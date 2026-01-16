import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const OPENAI_KEY = process.env.OPENAI_KEY;

app.post("/chat", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${OPENAI_KEY}`
        },
        body: JSON.stringify({
          model: "gpt-4.1-mini",
          messages: req.body.messages,
          temperature: 0.9
        })
      }
    );

    const data = await response.json();
    res.json({ reply: data.choices[0].message.content });
  } catch (err) {
    res.status(500).json({ error: "Deadside interference" });
  }
});
app.get("/health", (req, res) => {
  res.send("Shadowman backend OK");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Shadowman backend listening on port ${PORT}`);
});

