import { MessageRepository } from '../../core/interfaces/MessageRepository';
import { Message } from '../../core/entities/Message';

export class InMemoryMessageRepository implements MessageRepository {
    private messages: Message[] = [];

    async save(message: Message): Promise<void> {
        this.messages.push(message);
    }

    async findByUserId(userId: string): Promise<Message[]> {
        return this.messages.filter(message => message.userId === userId);
    }
}
