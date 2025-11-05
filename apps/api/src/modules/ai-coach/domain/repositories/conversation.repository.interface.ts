import { ConversationEntity } from '../entities/conversation.entity';

/**
 * Conversation Repository Interface
 * Defines the contract for conversation persistence operations
 */
export interface IConversationRepository {
  /**
   * Create a new conversation
   */
  create(userId: string, title: string): Promise<ConversationEntity>;

  /**
   * Find all conversations for a user
   */
  findByUserId(userId: string): Promise<ConversationEntity[]>;

  /**
   * Find a conversation by ID
   */
  findById(id: string): Promise<ConversationEntity | null>;

  /**
   * Delete a conversation
   */
  delete(id: string): Promise<void>;
}

