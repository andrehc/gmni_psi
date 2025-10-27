import { Insight } from '../entities/Insight'; // Importa a entidade Insight

export interface InsightRepository {
    /**
     * Salva um insight no armazenamento.
     * @param insight A entidade Insight a ser salva.
     */
    save(insight: Insight): Promise<void>;

    /**
     * Encontra todos os insights associados a um usuário específico.
     * @param userId O ID do usuário cujos insights serão buscados.
     * @returns Uma Promise que resolve para um array de entidades Insight.
     */
    findByUserId(userId: string): Promise<Insight[]>;

    // Outros métodos possíveis, se necessário no futuro:
    // findById(id: string): Promise<Insight | null>;
    // delete(id: string): Promise<void>;
    // update(insight: Insight): Promise<void>;
}