import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { IConversationRepository } from '../../domain/repositories/conversation.repository.interface';
import { IMessageRepository } from '../../domain/repositories/message.repository.interface';
import { IGeminiService } from '../ports/gemini.service.interface';
import { IUserRepository } from '../../../auth/domain/repositories/user.repository.interface';
import { ITrainingPlanRepository } from '../../../training/domain/repositories/training-plan.repository.interface';
import { ISessionRepository } from '../../../training/domain/repositories/session.repository.interface';

/**
 * Send Message Use Case
 * Handles sending a message and getting AI response with full user context
 */
@Injectable()
export class SendMessageUseCase {
  constructor(
    @Inject('IConversationRepository')
    private readonly conversationRepository: IConversationRepository,
    @Inject('IMessageRepository')
    private readonly messageRepository: IMessageRepository,
    @Inject('IGeminiService')
    private readonly geminiService: IGeminiService,
    @Inject('IUserRepository')
    private readonly userRepository: IUserRepository,
    @Inject('ITrainingPlanRepository')
    private readonly trainingPlanRepository: ITrainingPlanRepository,
    @Inject('ISessionRepository')
    private readonly sessionRepository: ISessionRepository,
  ) {}

  async execute(conversationId: string, userId: string, content: string) {
    // 1. Verify conversation exists and belongs to user
    const conversation = await this.conversationRepository.findById(conversationId);
    
    if (!conversation) {
      throw new NotFoundException('Conversation not found');
    }

    if (conversation.userId !== userId) {
      throw new NotFoundException('Conversation not found');
    }

    // 2. Get user profile
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // 3. Get conversation history
    const previousMessages = await this.messageRepository.findByConversationId(conversationId);
    const conversationHistory = previousMessages.map(msg => ({
      role: msg.role,
      content: msg.content,
    }));

    // 4. Get user training context
    const activePlan = await this.trainingPlanRepository.findActiveByUserId(userId);
    
    let recentSessions = [];
    if (activePlan) {
      // Get sessions from current week
      recentSessions = await this.sessionRepository.findByWeek(
        activePlan.id,
        activePlan.currentWeek,
      );
    }

    // 5. Build user context for AI
    const userContext = {
      email: user.email,
      goal: user.goal || 'No definido',
      level: user.level || 'No definido',
      activePlan: activePlan ? {
        name: activePlan.name,
        currentWeek: activePlan.currentWeek,
        weeksTotal: activePlan.weeksTotal,
        goal: activePlan.goal,
        level: activePlan.level,
      } : undefined,
      recentSessions: recentSessions.map(session => ({
        type: session.type,
        distanceKm: session.distanceKm,
        completed: session.completed,
        notes: session.notes,
      })),
    };

    // 6. Save user message
    const userMessage = await this.messageRepository.create(
      conversationId,
      'user',
      content,
    );

    // 7. Generate AI response
    const aiResponse = await this.geminiService.generateResponse(
      content,
      conversationHistory,
      userContext,
    );

    // 8. Save AI message with metadata
    const metadata = aiResponse.requiresPlanAdjustment
      ? {
          requiresPlanAdjustment: true,
          suggestedAdjustment: aiResponse.suggestedAdjustment,
        }
      : null;

    const assistantMessage = await this.messageRepository.create(
      conversationId,
      'assistant',
      aiResponse.response,
      metadata,
    );

    // 9. Return both messages
    return {
      userMessage: userMessage.toPublic(),
      assistantMessage: assistantMessage.toPublic(),
    };
  }
}

