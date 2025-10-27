import { ChatGateway } from '../interfaces/ChatGateway';
import { MessageRepository } from '../interfaces/MessageRepository';
import { InsightRepository } from '../interfaces/InsightRepository';
import { Message } from '../entities/Message';
import { Insight } from '../entities/Insight';

export class SendMessageUseCase {
    constructor(
        private chatGateway: ChatGateway,
        private messageRepository: MessageRepository,
        private insightRepository: InsightRepository
    ) { }

    async execute(userId: string, userInput: string): Promise<{ response: string, insight?: Insight }> {
        // 1. Obter histórico de mensagens do usuário
        const history = await this.messageRepository.findByUserId(userId);

        // 2. Salvar mensagem do usuário
        const userMessage = new Message(userId, userInput, 'user');
        await this.messageRepository.save(userMessage);

        // 3. Obter resposta da IA via Gateway
        const aiResponse = await this.chatGateway.getResponse(userInput, history);

        // 4. Salvar resposta da IA
        const aiMessage = new Message(userId, aiResponse, 'assistant');
        await this.messageRepository.save(aiMessage);

        // 5. Gerar insight com base na interação
        let insight: Insight | undefined;
        if (aiResponse.includes("conselho") || aiResponse.includes("dica")) {
            insight = new Insight(userId, userMessage.id, aiMessage.id, `Conselho recebido: "${aiResponse}"`, "Conselho");
            await this.insightRepository.save(insight);
        }

        return { response: aiResponse, insight };
    }
}