import pkg from "whatsapp-web.js";
const { Client, LocalAuth } = pkg;
import qrcode from "qrcode-terminal";

let isReady = false;

const client = new Client({
    authStrategy: new LocalAuth({ clientId: "meu-bot" }),
    puppeteer: { headless: true }
});

client.on("qr", qr => {
    console.log("📱 Escaneie o QR Code abaixo para conectar (apenas uma vez):");
    qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
    isReady = true;
    console.log("✅ Bot do WhatsApp conectado e pronto para enviar mensagens!");
});

client.initialize();

export { client, isReady };
