import { Injectable, Inject } from '@nestjs/common';
import { IConversationRepository } from '../../domain/repositories/conversation.repository.interface';

/**
 * Get User Conversations Use Case
 * Retrieves all conversations for a user
 */
@Injectable()
export class GetUserConversationsUseCase {
  constructor(
    @Inject('IConversationRepository')
    private readonly conversationRepository: IConversationRepository,
  ) {}

  async execute(userId: string) {
    const conversations = await this.conversationRepository.findByUserId(userId);
    
    return conversations.map(conversation => conversation.toPublic());
  }
}

