import { InsightRepository } from '../../core/interfaces/InsightRepository';
import { Insight } from '../../core/entities/Insight';

export class InMemoryInsightRepository implements InsightRepository {
    private insights: Insight[] = [];

    async save(insight: Insight): Promise<void> {
        this.insights.push(insight);
    }

    async findByUserId(userId: string): Promise<Insight[]> {
        return this.insights.filter(insight => insight.userId === userId);
    }
}
