import { Session as PrismaSession } from '@ai-running-coach/database';
import { SessionEntity } from '../../domain/entities/session.entity';

/**
 * Mapper between Prisma Session and domain entity
 */
export class PrismaSessionMapper {
  static toDomain(prismaSession: PrismaSession): SessionEntity {
    return new SessionEntity(
      prismaSession.id,
      prismaSession.createdAt,
      prismaSession.updatedAt,
      prismaSession.trainingPlanId,
      prismaSession.weekNumber,
      prismaSession.dayOfWeek,
      prismaSession.type,
      prismaSession.distanceKm ?? undefined,
      prismaSession.durationMinutes ?? undefined,
      prismaSession.paceMinPerKm ?? undefined,
      prismaSession.description ?? undefined,
      prismaSession.completed,
      prismaSession.completedAt ?? undefined,
      prismaSession.actualDistanceKm ?? undefined,
      prismaSession.actualDurationMinutes ?? undefined,
      prismaSession.notes ?? undefined,
    );
  }
}

