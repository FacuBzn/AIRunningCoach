import { Module } from '@nestjs/common';
import { PrismaService } from '@/shared/infrastructure/database/prisma.service';

// Presentation Layer
import { TrainingController } from './presentation/controllers/training.controller';

// Application Layer (Use Cases)
import { CreateTrainingPlanUseCase } from './application/use-cases/create-training-plan.use-case';
import { GetUserTrainingPlansUseCase } from './application/use-cases/get-user-training-plans.use-case';
import { GetWeekSessionsUseCase } from './application/use-cases/get-week-sessions.use-case';
import { CompleteSessionUseCase } from './application/use-cases/complete-session.use-case';

// Infrastructure Layer (Adapters)
import { PrismaTrainingPlanRepository } from './infrastructure/adapters/prisma-training-plan.repository';
import { PrismaSessionRepository } from './infrastructure/adapters/prisma-session.repository';

/**
 * Training Module
 * Configures dependency injection for training plans and sessions
 * 
 * Architecture layers:
 * - Presentation: Controllers, DTOs
 * - Application: Use Cases
 * - Domain: Entities, Value Objects, Repository Interfaces
 * - Infrastructure: Adapters (Prisma)
 */
@Module({
  controllers: [TrainingController],
  providers: [
    // Use Cases
    CreateTrainingPlanUseCase,
    GetUserTrainingPlansUseCase,
    GetWeekSessionsUseCase,
    CompleteSessionUseCase,

    // Infrastructure Adapters (implementing ports)
    {
      provide: 'ITrainingPlanRepository',
      useClass: PrismaTrainingPlanRepository,
    },
    {
      provide: 'ISessionRepository',
      useClass: PrismaSessionRepository,
    },

    // Shared services
    PrismaService,
  ],
  exports: [
    'ITrainingPlanRepository',
    'ISessionRepository',
  ],
})
export class TrainingModule {}

