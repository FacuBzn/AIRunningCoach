import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/shared/infrastructure/database/prisma.service';
import { ITrainingPlanRepository } from '../../domain/repositories/training-plan.repository.interface';
import { TrainingPlanEntity } from '../../domain/entities/training-plan.entity';
import { PrismaTrainingPlanMapper } from '../persistence/prisma-training-plan.mapper';

/**
 * Prisma implementation of training plan repository
 */
@Injectable()
export class PrismaTrainingPlanRepository implements ITrainingPlanRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    userId: string,
    name: string,
    goal: string,
    level: string,
    weeksTotal: number,
  ): Promise<TrainingPlanEntity> {
    // Deactivate previous plans
    await this.prisma.trainingPlan.updateMany({
      where: { userId, isActive: true },
      data: { isActive: false },
    });

    const trainingPlan = await this.prisma.trainingPlan.create({
      data: {
        userId,
        name,
        goal,
        level,
        weeksTotal,
      },
    });

    return PrismaTrainingPlanMapper.toDomain(trainingPlan);
  }

  async findById(id: string): Promise<TrainingPlanEntity | null> {
    const trainingPlan = await this.prisma.trainingPlan.findUnique({
      where: { id },
    });

    return trainingPlan ? PrismaTrainingPlanMapper.toDomain(trainingPlan) : null;
  }

  async findByUserId(userId: string): Promise<TrainingPlanEntity[]> {
    const trainingPlans = await this.prisma.trainingPlan.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });

    return trainingPlans.map(PrismaTrainingPlanMapper.toDomain);
  }

  async findActiveByUserId(userId: string): Promise<TrainingPlanEntity | null> {
    const trainingPlan = await this.prisma.trainingPlan.findFirst({
      where: { userId, isActive: true },
      orderBy: { createdAt: 'desc' },
    });

    return trainingPlan ? PrismaTrainingPlanMapper.toDomain(trainingPlan) : null;
  }

  async update(
    id: string,
    data: Partial<{
      name: string;
      currentWeek: number;
      isActive: boolean;
    }>,
  ): Promise<TrainingPlanEntity> {
    const trainingPlan = await this.prisma.trainingPlan.update({
      where: { id },
      data,
    });

    return PrismaTrainingPlanMapper.toDomain(trainingPlan);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.trainingPlan.delete({
      where: { id },
    });
  }
}

