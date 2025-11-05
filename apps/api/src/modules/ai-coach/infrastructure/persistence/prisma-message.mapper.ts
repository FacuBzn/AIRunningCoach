import { Message } from '@ai-running-coach/database';
import { MessageEntity } from '../../domain/entities/message.entity';

/**
 * Mapper between Prisma Message model and MessageEntity
 */
export class PrismaMessageMapper {
  /**
   * Convert Prisma model to Domain entity
   */
  static toDomain(prismaMessage: Message): MessageEntity {
    return new MessageEntity(
      prismaMessage.id,
      prismaMessage.conversationId,
      prismaMessage.role as 'user' | 'assistant',
      prismaMessage.content,
      prismaMessage.metadata as Record<string, any> | null,
      prismaMessage.createdAt,
    );
  }

  /**
   * Convert Domain entity to Prisma model data
   */
  static toPersistence(entity: MessageEntity) {
    return {
      id: entity.id,
      conversationId: entity.conversationId,
      role: entity.role,
      content: entity.content,
      metadata: entity.metadata,
      createdAt: entity.createdAt,
    };
  }
}

