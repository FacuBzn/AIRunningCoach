import { TrainingPlan as PrismaTrainingPlan } from '@ai-running-coach/database';
import { TrainingPlanEntity } from '../../domain/entities/training-plan.entity';

/**
 * Mapper between Prisma TrainingPlan and domain entity
 */
export class PrismaTrainingPlanMapper {
  static toDomain(prismaTrainingPlan: PrismaTrainingPlan): TrainingPlanEntity {
    return new TrainingPlanEntity(
      prismaTrainingPlan.id,
      prismaTrainingPlan.createdAt,
      prismaTrainingPlan.updatedAt,
      prismaTrainingPlan.userId,
      prismaTrainingPlan.name,
      prismaTrainingPlan.goal,
      prismaTrainingPlan.level,
      prismaTrainingPlan.weeksTotal,
      prismaTrainingPlan.currentWeek,
      prismaTrainingPlan.isActive,
    );
  }
}

