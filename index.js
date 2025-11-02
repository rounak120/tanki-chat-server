import express from "express";
import cors from "cors";
import translate from "google-translate-api-x";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/translate", async (req, res) => {
  const { text, to } = req.body;
  if (!text) return res.status(400).json({ error: "No text provided" });
  try {
    const result = await translate(text, { to: to || "en" });
    res.json({ translatedText: result.text });
  } catch (err) {
    console.error("Translation error:", err);
    res.status(500).json({ error: err.message });
  }
});

app.get("/", (req, res) => {
  res.send("Tanki Translator API is running!");
});

app.listen(3000, () => console.log("Server running on port 3000"));
