# 📩 BotForm - Integração de Formulário com WhatsApp

Este projeto é uma API desenvolvida em **Node.js** e **Express** que recebe dados de formulários e envia automaticamente para um número no **WhatsApp**, utilizando a biblioteca [`whatsapp-web.js`](https://github.com/pedroslopez/whatsapp-web.js).

## 🚀 Funcionalidades
- Recebe dados de formulário (`name`, `phone`, `email`, `message`).
- Envia as informações recebidas diretamente para o WhatsApp.
- Endpoint para verificar se a API está ativa.
- Verificação para garantir que o bot esteja pronto antes de enviar mensagens.

## 🛠️ Tecnologias
- Node.js
- Express
- whatsapp-web.js
- dotenv

## 📂 Estrutura
project/
│-- config/whatsapp.js # Configuração do cliente WhatsApp
│-- routes/formRoutes.js # Rotas da API
│-- server.js # Servidor Express
│-- .env # Variáveis de ambiente
│-- .gitignore # Arquivos ignorados pelo Git
│-- package.json

## 🔐 Segurança
- Não enviar `.wwebjs_auth` e `.wwebjs_cache` para o GitHub.
- Manter `.env` fora do controle de versão.
