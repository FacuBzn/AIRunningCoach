import { MessageEntity } from '../entities/message.entity';

/**
 * Message Repository Interface
 * Defines the contract for message persistence operations
 */
export interface IMessageRepository {
  /**
   * Create a new message in a conversation
   */
  create(
    conversationId: string,
    role: 'user' | 'assistant',
    content: string,
    metadata?: Record<string, any>
  ): Promise<MessageEntity>;

  /**
   * Find all messages for a conversation
   */
  findByConversationId(conversationId: string): Promise<MessageEntity[]>;
}

