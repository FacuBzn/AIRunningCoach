import { Conversation } from '@ai-running-coach/database';
import { ConversationEntity } from '../../domain/entities/conversation.entity';

/**
 * Mapper between Prisma Conversation model and ConversationEntity
 */
export class PrismaConversationMapper {
  /**
   * Convert Prisma model to Domain entity
   */
  static toDomain(prismaConversation: Conversation): ConversationEntity {
    return new ConversationEntity(
      prismaConversation.id,
      prismaConversation.userId,
      prismaConversation.title,
      prismaConversation.createdAt,
      prismaConversation.updatedAt,
    );
  }

  /**
   * Convert Domain entity to Prisma model data
   */
  static toPersistence(entity: ConversationEntity) {
    return {
      id: entity.id,
      userId: entity.userId,
      title: entity.title,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }
}

