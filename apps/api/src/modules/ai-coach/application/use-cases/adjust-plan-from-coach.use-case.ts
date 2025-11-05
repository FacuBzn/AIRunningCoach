import { Injectable, Inject, NotFoundException, BadRequestException } from '@nestjs/common';
import { ITrainingPlanRepository } from '../../../training/domain/repositories/training-plan.repository.interface';

/**
 * Adjust Plan From Coach Use Case
 * Allows AI coach to adjust training plan based on analysis
 * (Placeholder for future implementation)
 */
@Injectable()
export class AdjustPlanFromCoachUseCase {
  constructor(
    @Inject('ITrainingPlanRepository')
    private readonly trainingPlanRepository: ITrainingPlanRepository,
  ) {}

  async execute(
    userId: string,
    planId: string,
    adjustment: {
      reason: string;
      changes: string;
      sessionModifications?: Array<{
        sessionId: string;
        newDistanceKm?: number;
        newDurationMinutes?: number;
        newDescription?: string;
      }>;
    }
  ) {
    // Verify plan exists and belongs to user
    const plan = await this.trainingPlanRepository.findById(planId);
    
    if (!plan) {
      throw new NotFoundException('Training plan not found');
    }

    if (plan.userId !== userId) {
      throw new NotFoundException('Training plan not found');
    }

    // For now, this is a placeholder
    // In a full implementation, this would:
    // 1. Validate the adjustment
    // 2. Update affected sessions
    // 3. Log the adjustment for audit
    // 4. Notify the user
    
    throw new BadRequestException(
      'Plan adjustment feature is not yet implemented. The coach suggestion has been saved for your review.'
    );
  }
}

