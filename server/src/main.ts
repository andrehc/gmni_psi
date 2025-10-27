import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { GoogleGeminiChatGateway } from './infra/gateways/GoogleGeminiChatGateway';
import { SendMessageUseCase } from './core/usecases/SendMessageUseCase';
import { ChatController } from './infra/controllers/ChatController';
import { InMemoryMessageRepository } from './infra/repositories/InMemoryMessageRepository';
import { InMemoryInsightRepository } from './infra/repositories/InMemoryInsightRepository'; // <-- Atualize este caminho se necessário

async function startServer() {
    try {
        const app = express();
        const port = process.env.PORT || 3000;

        app.use(cors());
        app.use(express.json());

        // Rota inicial
        app.get('/', (req, res) => {
            res.json({ message: 'Servidor de chat está rodando. Use POST /chat para enviar mensagens.' });
        });

        const geminiApiKey = process.env.GEMINI_API_KEY;
        if (!geminiApiKey) {
            throw new Error("GEMINI_API_KEY não encontrada nas variáveis de ambiente.");
        }

        const chatGateway = new GoogleGeminiChatGateway(geminiApiKey);
        const messageRepository = new InMemoryMessageRepository();
        const insightRepository = new InMemoryInsightRepository();

        const sendMessageUseCase = new SendMessageUseCase(chatGateway, messageRepository, insightRepository);
        const chatController = new ChatController(sendMessageUseCase);

        app.post('/chat', (req, res) => chatController.handle(req, res));

        app.listen(port, () => {
            console.log(`Servidor rodando em http://localhost:${port}`);
        });

        // Mantém o processo em execução
        process.on('SIGINT', () => {
            console.log('Servidor encerrado');
            process.exit(0);
        });

    } catch (error) {
        console.error('Erro ao iniciar o servidor:', error);
        process.exit(1);
    }
}

startServer();
