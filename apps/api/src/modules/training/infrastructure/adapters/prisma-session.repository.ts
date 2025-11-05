import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/shared/infrastructure/database/prisma.service';
import { ISessionRepository } from '../../domain/repositories/session.repository.interface';
import { SessionEntity } from '../../domain/entities/session.entity';
import { PrismaSessionMapper } from '../persistence/prisma-session.mapper';

/**
 * Prisma implementation of session repository
 */
@Injectable()
export class PrismaSessionRepository implements ISessionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: {
    trainingPlanId: string;
    weekNumber: number;
    dayOfWeek: number;
    type: string;
    distanceKm?: number;
    durationMinutes?: number;
    paceMinPerKm?: string;
    description?: string;
  }): Promise<SessionEntity> {
    const session = await this.prisma.session.create({
      data,
    });

    return PrismaSessionMapper.toDomain(session);
  }

  async findById(id: string): Promise<SessionEntity | null> {
    const session = await this.prisma.session.findUnique({
      where: { id },
    });

    return session ? PrismaSessionMapper.toDomain(session) : null;
  }

  async findByTrainingPlanId(trainingPlanId: string): Promise<SessionEntity[]> {
    const sessions = await this.prisma.session.findMany({
      where: { trainingPlanId },
      orderBy: [{ weekNumber: 'asc' }, { dayOfWeek: 'asc' }],
    });

    return sessions.map(PrismaSessionMapper.toDomain);
  }

  async findByWeek(trainingPlanId: string, weekNumber: number): Promise<SessionEntity[]> {
    const sessions = await this.prisma.session.findMany({
      where: {
        trainingPlanId,
        weekNumber,
      },
      orderBy: { dayOfWeek: 'asc' },
    });

    return sessions.map(PrismaSessionMapper.toDomain);
  }

  async markCompleted(
    id: string,
    actualDistanceKm?: number,
    actualDurationMinutes?: number,
    notes?: string,
  ): Promise<SessionEntity> {
    const session = await this.prisma.session.update({
      where: { id },
      data: {
        completed: true,
        completedAt: new Date(),
        actualDistanceKm,
        actualDurationMinutes,
        notes,
      },
    });

    return PrismaSessionMapper.toDomain(session);
  }

  async update(
    id: string,
    data: Partial<{
      distanceKm: number;
      durationMinutes: number;
      paceMinPerKm: string;
      description: string;
      completed: boolean;
    }>,
  ): Promise<SessionEntity> {
    const session = await this.prisma.session.update({
      where: { id },
      data,
    });

    return PrismaSessionMapper.toDomain(session);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.session.delete({
      where: { id },
    });
  }

  async getCompletedCount(trainingPlanId: string, weekNumber: number): Promise<number> {
    return this.prisma.session.count({
      where: {
        trainingPlanId,
        weekNumber,
        completed: true,
      },
    });
  }
}

