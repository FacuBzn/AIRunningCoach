import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { IConversationRepository } from '../../domain/repositories/conversation.repository.interface';
import { IMessageRepository } from '../../domain/repositories/message.repository.interface';

/**
 * Get Conversation Messages Use Case
 * Retrieves all messages for a conversation
 */
@Injectable()
export class GetConversationMessagesUseCase {
  constructor(
    @Inject('IConversationRepository')
    private readonly conversationRepository: IConversationRepository,
    @Inject('IMessageRepository')
    private readonly messageRepository: IMessageRepository,
  ) {}

  async execute(conversationId: string, userId: string) {
    // Verify conversation exists and belongs to user
    const conversation = await this.conversationRepository.findById(conversationId);
    
    if (!conversation) {
      throw new NotFoundException('Conversation not found');
    }

    if (conversation.userId !== userId) {
      throw new NotFoundException('Conversation not found');
    }

    const messages = await this.messageRepository.findByConversationId(conversationId);
    
    return messages.map(message => message.toPublic());
  }
}

