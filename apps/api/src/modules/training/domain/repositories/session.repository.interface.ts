import { SessionEntity } from '../entities/session.entity';

/**
 * Session repository interface (port)
 */
export interface ISessionRepository {
  /**
   * Create a new session
   */
  create(data: {
    trainingPlanId: string;
    weekNumber: number;
    dayOfWeek: number;
    type: string;
    distanceKm?: number;
    durationMinutes?: number;
    paceMinPerKm?: string;
    description?: string;
  }): Promise<SessionEntity>;

  /**
   * Find session by id
   */
  findById(id: string): Promise<SessionEntity | null>;

  /**
   * Find all sessions for a training plan
   */
  findByTrainingPlanId(trainingPlanId: string): Promise<SessionEntity[]>;

  /**
   * Find sessions by week
   */
  findByWeek(trainingPlanId: string, weekNumber: number): Promise<SessionEntity[]>;

  /**
   * Mark session as completed
   */
  markCompleted(
    id: string,
    actualDistanceKm?: number,
    actualDurationMinutes?: number,
    notes?: string,
  ): Promise<SessionEntity>;

  /**
   * Update session
   */
  update(
    id: string,
    data: Partial<{
      distanceKm: number;
      durationMinutes: number;
      paceMinPerKm: string;
      description: string;
      completed: boolean;
    }>,
  ): Promise<SessionEntity>;

  /**
   * Delete session
   */
  delete(id: string): Promise<void>;

  /**
   * Get completed sessions count
   */
  getCompletedCount(trainingPlanId: string, weekNumber: number): Promise<number>;
}

