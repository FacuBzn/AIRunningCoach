import { BaseEntity } from '@/shared/domain/base.entity';

/**
 * TrainingPlan domain entity
 */
export class TrainingPlanEntity extends BaseEntity {
  constructor(
    id: string,
    createdAt: Date,
    updatedAt: Date,
    public readonly userId: string,
    public readonly name: string,
    public readonly goal: string,
    public readonly level: string,
    public readonly weeksTotal: number,
    public readonly currentWeek: number,
    public readonly isActive: boolean,
  ) {
    super(id, createdAt, updatedAt);
  }

  /**
   * Check if plan is completed
   */
  isCompleted(): boolean {
    return this.currentWeek > this.weeksTotal;
  }

  /**
   * Get completion percentage
   */
  getCompletionPercentage(): number {
    return Math.min((this.currentWeek / this.weeksTotal) * 100, 100);
  }

  /**
   * Get public representation
   */
  toPublic() {
    return {
      id: this.id,
      userId: this.userId,
      name: this.name,
      goal: this.goal,
      level: this.level,
      weeksTotal: this.weeksTotal,
      currentWeek: this.currentWeek,
      isActive: this.isActive,
      completionPercentage: this.getCompletionPercentage(),
      isCompleted: this.isCompleted(),
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}

