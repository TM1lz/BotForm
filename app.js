import express from "express";
import routes from "./router/forms.js";
import dotenv from "dotenv";
import cors from "cors"; // 👈 Importar CORS

dotenv.config();

const app = express();

// Permite requisições do seu frontend (React)
app.use(cors({
  origin: "http://localhost:5173", // endereço do frontend
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// Para receber JSON no body
app.use(express.json());

// Rotas
app.use(routes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
