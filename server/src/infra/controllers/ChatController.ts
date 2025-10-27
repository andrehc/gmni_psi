import { Request, Response } from 'express';
import { SendMessageUseCase } from '../../core/usecases/SendMessageUseCase';

export class ChatController {
    constructor(private sendMessageUseCase: SendMessageUseCase) { }

    async handle(req: Request, res: Response): Promise<void> {
        try {
            const { userId, message } = req.body;

            if (!userId || !message) {
                res.status(400).json({ error: 'userId e message são obrigatórios.' });
                return;
            }

            // Executa o Use Case
            const result = await this.sendMessageUseCase.execute(userId, message);

            // Retorna a resposta da IA
            res.json({ response: result.response, insight: result.insight });

        } catch (error) {
            console.error('Erro detalhado no ChatController:', error);
            if (error instanceof Error) {
                // Retorna a mensagem de erro específica para ajudar no debug
                res.status(500).json({ 
                    error: 'Erro interno no servidor.',
                    details: error.message,
                    stack: error.stack
                });
            } else {
                res.status(500).json({ 
                    error: 'Erro interno no servidor.',
                    details: 'Erro desconhecido'
                });
            }
        }
    }
}