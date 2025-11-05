import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { ISessionRepository } from '../../domain/repositories/session.repository.interface';

export interface CompleteSessionDto {
  sessionId: string;
  actualDistanceKm?: number;
  actualDurationMinutes?: number;
  notes?: string;
}

/**
 * Complete Session Use Case
 */
@Injectable()
export class CompleteSessionUseCase {
  constructor(
    @Inject('ISessionRepository')
    private readonly sessionRepository: ISessionRepository,
  ) {}

  async execute(dto: CompleteSessionDto) {
    const session = await this.sessionRepository.findById(dto.sessionId);
    
    if (!session) {
      throw new NotFoundException('Session not found');
    }

    const completedSession = await this.sessionRepository.markCompleted(
      dto.sessionId,
      dto.actualDistanceKm,
      dto.actualDurationMinutes,
      dto.notes,
    );

    return completedSession.toPublic();
  }
}

