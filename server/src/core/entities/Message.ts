export type MessageRole = 'user' | 'assistant'; // ou 'model', dependendo da API

export class Message {
    public readonly id: string; // Identificador único da mensagem
    public readonly userId: string; // Identificador do usuário associado
    public readonly text: string; // Conteúdo textual da mensagem
    public readonly role: MessageRole; // Papel: 'user' ou 'assistant'
    public readonly timestamp: Date; // Data e hora em que a mensagem foi criada/enviada

    constructor(userId: string, text: string, role: MessageRole, id?: string) {
        this.id = id || crypto.randomUUID(); // Gera um ID único se não for fornecido (requer Node.js 14.19+ ou polyfill)
        this.userId = userId;
        this.text = text;
        this.role = role;
        this.timestamp = new Date(); // Define o timestamp como o momento da criação
    }
}