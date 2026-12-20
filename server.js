const express = require("express");
const { GoogleGenAI } = require("@google/genai");

const app = express();

app.use(express.json());
app.use(express.static("public"));

const ai = new GoogleGenAI({
apiKey: process.env.GEMINI_API_KEY
});

app.post("/gerar", async (req, res) => {
try {
const pedido = req.body.pedido;

if (!pedido || typeof pedido !== "string") {
  return res.status(400).json({
    erro: "Digite seu pedido."
  });
}

const resposta = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: pedido
});

res.json({
  resultado: resposta.text
});

} catch (erro) {
console.error(erro);
res.status(500).json({
erro: "Não foi possível gerar a resposta."
});
}
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
console.log("xX_Xx Hub AI iniciado na porta " + PORT);
});
