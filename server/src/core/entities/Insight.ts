// packages/core/src/entities/Insight.ts

export class Insight {
    public readonly id: string; // Identificador único do insight
    public readonly userId: string; // Identificador do usuário associado ao insight
    public readonly sessionId?: string; // Identificador opcional da sessão de chat (pode ser útil para agrupar insights)
    public readonly content: string; // O texto do insight, conselho ou trade-off gerado
    public readonly category?: string; // Categoria opcional (ex: "Conselho", "Dica", "Autoconhecimento", "Estresse")
    public readonly timestamp: Date; // Data e hora em que o insight foi gerado

    constructor(
        userId: string,
        content: string,
        id?: string,
        sessionId?: string,
        category?: string
    ) {
        this.id = id || crypto.randomUUID(); // Gera um ID único se não for fornecido
        this.userId = userId;
        this.sessionId = sessionId;
        this.content = content;
        this.category = category;
        this.timestamp = new Date(); // Define o timestamp como o momento da criação
    }
}