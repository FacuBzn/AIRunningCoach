import { Injectable, Inject } from '@nestjs/common';
import { IConversationRepository } from '../../domain/repositories/conversation.repository.interface';

/**
 * Create Conversation Use Case
 * Creates a new conversation for a user
 */
@Injectable()
export class CreateConversationUseCase {
  constructor(
    @Inject('IConversationRepository')
    private readonly conversationRepository: IConversationRepository,
  ) {}

  async execute(userId: string, title?: string) {
    const conversationTitle = title || 'Nueva conversación';
    
    const conversation = await this.conversationRepository.create(
      userId,
      conversationTitle,
    );

    return conversation.toPublic();
  }
}

