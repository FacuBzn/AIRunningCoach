import { Injectable, Inject } from '@nestjs/common';
import { ITrainingPlanRepository } from '../../domain/repositories/training-plan.repository.interface';
import { ISessionRepository } from '../../domain/repositories/session.repository.interface';

export interface CreateTrainingPlanDto {
  userId: string;
  goal: string;
  level: string;
}

/**
 * Create Training Plan Use Case
 * Generates a training plan with sessions based on goal and level
 */
@Injectable()
export class CreateTrainingPlanUseCase {
  constructor(
    @Inject('ITrainingPlanRepository')
    private readonly trainingPlanRepository: ITrainingPlanRepository,
    @Inject('ISessionRepository')
    private readonly sessionRepository: ISessionRepository,
  ) {}

  async execute(dto: CreateTrainingPlanDto) {
    // Determine plan parameters based on goal
    const planConfig = this.getPlanConfiguration(dto.goal, dto.level);

    // Create training plan
    const trainingPlan = await this.trainingPlanRepository.create(
      dto.userId,
      planConfig.name,
      dto.goal,
      dto.level,
      planConfig.weeks,
    );

    // Generate sessions for all weeks
    await this.generateSessions(trainingPlan.id, planConfig);

    return trainingPlan.toPublic();
  }

  private getPlanConfiguration(goal: string, level: string) {
    const configs: Record<string, any> = {
      '5K-beginner': {
        name: 'Plan 5K Principiante',
        weeks: 8,
        sessionsPerWeek: 3,
      },
      '5K-intermediate': {
        name: 'Plan 5K Intermedio',
        weeks: 6,
        sessionsPerWeek: 4,
      },
      '10K-beginner': {
        name: 'Plan 10K Principiante',
        weeks: 10,
        sessionsPerWeek: 3,
      },
      '10K-intermediate': {
        name: 'Plan 10K Intermedio',
        weeks: 8,
        sessionsPerWeek: 4,
      },
      '21K-beginner': {
        name: 'Plan Media Maratón Principiante',
        weeks: 12,
        sessionsPerWeek: 4,
      },
      '21K-intermediate': {
        name: 'Plan Media Maratón Intermedio',
        weeks: 10,
        sessionsPerWeek: 4,
      },
    };

    const key = `${goal}-${level}`;
    return configs[key] || configs['10K-beginner'];
  }

  private async generateSessions(trainingPlanId: string, config: any) {
    const sessions = [];

    for (let week = 1; week <= config.weeks; week++) {
      // Generate sessions based on week progression
      if (config.sessionsPerWeek >= 3) {
        // Monday: Easy run
        sessions.push({
          trainingPlanId,
          weekNumber: week,
          dayOfWeek: 1,
          type: 'easy_run',
          distanceKm: 5 + (week * 0.5),
          durationMinutes: 30 + (week * 2),
          paceMinPerKm: '6:00',
          description: 'Carrera suave para calentar la semana',
        });

        // Wednesday: Intervals or Tempo
        sessions.push({
          trainingPlanId,
          weekNumber: week,
          dayOfWeek: 3,
          type: week % 2 === 0 ? 'intervals' : 'tempo',
          distanceKm: 6 + (week * 0.3),
          durationMinutes: 35 + (week * 2),
          paceMinPerKm: '5:30',
          description: week % 2 === 0 ? 'Intervalos de velocidad' : 'Carrera a ritmo sostenido',
        });

        // Saturday: Long run
        sessions.push({
          trainingPlanId,
          weekNumber: week,
          dayOfWeek: 6,
          type: 'long_run',
          distanceKm: 8 + (week * 1),
          durationMinutes: 45 + (week * 4),
          paceMinPerKm: '6:15',
          description: 'Carrera larga para resistencia',
        });
      }

      if (config.sessionsPerWeek >= 4) {
        // Friday: Recovery run
        sessions.push({
          trainingPlanId,
          weekNumber: week,
          dayOfWeek: 5,
          type: 'easy_run',
          distanceKm: 4 + (week * 0.3),
          durationMinutes: 25 + (week * 1.5),
          paceMinPerKm: '6:30',
          description: 'Carrera de recuperación',
        });
      }
    }

    // Create all sessions
    await Promise.all(sessions.map(session => this.sessionRepository.create(session)));
  }
}

