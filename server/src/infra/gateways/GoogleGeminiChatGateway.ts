// packages/infra/src/gateways/GoogleGeminiChatGateway.ts

import { GoogleGenerativeAI } from '@google/generative-ai'; // Biblioteca instalada correta
import { ChatGateway } from '../../core/interfaces/ChatGateway';
import { Message } from '../../core/entities/Message';

export class GoogleGeminiChatGateway implements ChatGateway {
    private genAI: GoogleGenerativeAI;
    private model: any; // Pode ser tipado como GenerativeModel do SDK, se importado

    constructor(apiKey: string) {
        this.genAI = new GoogleGenerativeAI(apiKey);
        // Use um modelo adequado para conversas de texto e suportado por startChat
        // gemini-2.5-flash é uma boa opção para tarefas rápidas e de baixo custo
        // gemini-2.0-flash é outra opção multimodal mais antiga
        this.model = this.genAI.getGenerativeModel({
            model: "gemini-2.5-flash", // <-- Modelo corrigido
            generationConfig: {
                temperature: 0.9,
                topK: 1,
                topP: 1,
                maxOutputTokens: 2048,
            }
        });
    }

    async getResponse(input: string, history: Message[]): Promise<string> {
        try {
            console.log('Iniciando chat com Gemini...', { input, historyLength: history.length });

            // 1. Formatar o histórico para o formato esperado pelo Gemini
            // O Gemini espera um array de objetos { role: 'user'|'model', parts: [{ text: string }] }
            // 'user' para mensagens do usuário, 'model' para respostas do modelo
            const formattedHistory = history.map(msg => ({
                role: msg.role === 'user' ? 'user' : 'model', // Mapeia a role corretamente para Gemini
                parts: [{ text: msg.text }]
            }));

            // 2. Iniciar o chat com o histórico
            // AQUI ESTÁ A CHAVE: startChat e passando o histórico formatado
            const chat = this.model.startChat({ history: formattedHistory });

            // 3. Enviar a mensagem do usuário e obter resposta
            // Agora, o modelo tem consciência do histórico da conversa
            const result = await chat.sendMessage(input); // <-- Apenas a nova mensagem é enviada aqui
            const response = await result.response; // Acessa o objeto response
            const responseText = response.text(); // Extrai o texto da resposta

            console.log('Resposta recebida do Gemini (com contexto):', { responseText });
            return responseText;

        } catch (error) {
            console.error('Erro detalhado no Gemini Gateway:', {
                error,
                message: error instanceof Error ? error.message : 'Erro desconhecido',
                stack: error instanceof Error ? error.stack : undefined
            });
            // Opcional: Tratar erros específicos da API (ex: limite de requisições)
            // if (error instanceof Error && error.message.includes('429')) {
            //   throw new Error("Limite de requisições da API excedido.");
            // }
            throw error; // Relança o erro para ser tratado superiormente (pelo Controller, por exemplo)
        }
    }
}