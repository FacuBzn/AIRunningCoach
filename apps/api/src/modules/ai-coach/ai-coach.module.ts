import { Module } from '@nestjs/common';
import { PrismaService } from '@/shared/infrastructure/database/prisma.service';

// Presentation Layer
import { AiCoachController } from './presentation/controllers/ai-coach.controller';

// Application Layer (Use Cases)
import { CreateConversationUseCase } from './application/use-cases/create-conversation.use-case';
import { GetUserConversationsUseCase } from './application/use-cases/get-user-conversations.use-case';
import { GetConversationMessagesUseCase } from './application/use-cases/get-conversation-messages.use-case';
import { SendMessageUseCase } from './application/use-cases/send-message.use-case';
import { AdjustPlanFromCoachUseCase } from './application/use-cases/adjust-plan-from-coach.use-case';

// Infrastructure Layer (Adapters)
import { PrismaConversationRepository } from './infrastructure/adapters/prisma-conversation.repository';
import { PrismaMessageRepository } from './infrastructure/adapters/prisma-message.repository';
import { GeminiAIService } from './infrastructure/adapters/gemini-ai.service';

// Import repositories from other modules
import { PrismaUserRepository } from '../auth/infrastructure/adapters/prisma-user.repository';
import { PrismaTrainingPlanRepository } from '../training/infrastructure/adapters/prisma-training-plan.repository';
import { PrismaSessionRepository } from '../training/infrastructure/adapters/prisma-session.repository';

/**
 * AI Coach Module
 * Configures dependency injection for AI coaching conversations
 * 
 * Architecture layers:
 * - Presentation: Controllers, DTOs
 * - Application: Use Cases
 * - Domain: Entities, Repository Interfaces
 * - Infrastructure: Adapters (Prisma, Gemini AI)
 */
@Module({
  controllers: [AiCoachController],
  providers: [
    // Use Cases
    CreateConversationUseCase,
    GetUserConversationsUseCase,
    GetConversationMessagesUseCase,
    SendMessageUseCase,
    AdjustPlanFromCoachUseCase,

    // Infrastructure Adapters (implementing ports)
    {
      provide: 'IConversationRepository',
      useClass: PrismaConversationRepository,
    },
    {
      provide: 'IMessageRepository',
      useClass: PrismaMessageRepository,
    },
    {
      provide: 'IGeminiService',
      useClass: GeminiAIService,
    },

    // Repositories from other modules (needed for SendMessageUseCase)
    {
      provide: 'IUserRepository',
      useClass: PrismaUserRepository,
    },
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
    'IConversationRepository',
    'IMessageRepository',
    'IGeminiService',
  ],
})
export class AiCoachModule {}

