import express from "express";
import { client, isReady } from "../config/whatsapp.js";

const router = express.Router();

router.post("/enviar-form", async (req, res) => {
    const { nome, phone, email, message } = req.body;

    try {
        if (!isReady) {
            return res.status(503).json({ sucesso: false, erro: "Bot do WhatsApp ainda não está pronto" });
        }

        await client.sendMessage(
            "5519982058389@c.us",
            `📩 Novo formulário recebido!\n\n👤 Nome: ${nome}\n📞 Telefone: ${phone}\n📧 Email: ${email}\n💬 Mensagem: ${message}`
        );

        res.status(200).json({ sucesso: true, mensagem: "Formulário enviado para o WhatsApp!" });

    } catch (error) {
        res.status(500).json({ sucesso: false, erro: error.message });
    }
});

export default router;
