import { TrainingPlanEntity } from '../entities/training-plan.entity';

/**
 * Training Plan repository interface (port)
 */
export interface ITrainingPlanRepository {
  /**
   * Create a new training plan
   */
  create(
    userId: string,
    name: string,
    goal: string,
    level: string,
    weeksTotal: number,
  ): Promise<TrainingPlanEntity>;

  /**
   * Find training plan by id
   */
  findById(id: string): Promise<TrainingPlanEntity | null>;

  /**
   * Find all training plans for a user
   */
  findByUserId(userId: string): Promise<TrainingPlanEntity[]>;

  /**
   * Find active training plan for a user
   */
  findActiveByUserId(userId: string): Promise<TrainingPlanEntity | null>;

  /**
   * Update training plan
   */
  update(
    id: string,
    data: Partial<{
      name: string;
      currentWeek: number;
      isActive: boolean;
    }>,
  ): Promise<TrainingPlanEntity>;

  /**
   * Delete training plan
   */
  delete(id: string): Promise<void>;
}

