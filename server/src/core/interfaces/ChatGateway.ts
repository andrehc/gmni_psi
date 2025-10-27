// packages/core/src/interfaces/ChatGateway.ts
import { Message } from '../entities/Message'; // Importe a entidade Message

export interface ChatGateway {
    getResponse(input: string, history: Message[]): Promise<string>;
}