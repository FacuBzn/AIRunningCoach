import { Injectable, Inject } from '@nestjs/common';
import { ITrainingPlanRepository } from '../../domain/repositories/training-plan.repository.interface';

/**
 * Get User Training Plans Use Case
 */
@Injectable()
export class GetUserTrainingPlansUseCase {
  constructor(
    @Inject('ITrainingPlanRepository')
    private readonly trainingPlanRepository: ITrainingPlanRepository,
  ) {}

  async execute(userId: string) {
    const plans = await this.trainingPlanRepository.findByUserId(userId);
    return plans.map(plan => plan.toPublic());
  }
}

