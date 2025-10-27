// packages/core/src/interfaces/MessageRepository.ts

import { Message } from '../entities/Message'; // Importa a entidade Message

export interface MessageRepository {
    /**
     * Salva uma mensagem no armazenamento.
     * @param message A entidade Message a ser salva.
     */
    save(message: Message): Promise<void>;

    /**
     * Encontra todas as mensagens associadas a um usuário específico.
     * @param userId O ID do usuário cujas mensagens serão buscadas.
     * @returns Uma Promise que resolve para um array de entidades Message.
     */
    findByUserId(userId: string): Promise<Message[]>;

    // Outros métodos possíveis, se necessário no futuro:
    // findById(id: string): Promise<Message | null>;
    // delete(id: string): Promise<void>;
    // update(message: Message): Promise<void>;
}