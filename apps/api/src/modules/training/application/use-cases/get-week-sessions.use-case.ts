import { Injectable, Inject } from '@nestjs/common';
import { ISessionRepository } from '../../domain/repositories/session.repository.interface';

/**
 * Get Week Sessions Use Case
 */
@Injectable()
export class GetWeekSessionsUseCase {
  constructor(
    @Inject('ISessionRepository')
    private readonly sessionRepository: ISessionRepository,
  ) {}

  async execute(trainingPlanId: string, weekNumber: number) {
    const sessions = await this.sessionRepository.findByWeek(trainingPlanId, weekNumber);
    return sessions.map(session => session.toPublic());
  }
}

