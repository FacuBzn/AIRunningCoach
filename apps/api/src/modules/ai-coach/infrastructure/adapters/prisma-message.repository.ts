import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/shared/infrastructure/database/prisma.service';
import { IMessageRepository } from '../../domain/repositories/message.repository.interface';
import { MessageEntity } from '../../domain/entities/message.entity';
import { PrismaMessageMapper } from '../persistence/prisma-message.mapper';

/**
 * Prisma implementation of message repository
 */
@Injectable()
export class PrismaMessageRepository implements IMessageRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    conversationId: string,
    role: 'user' | 'assistant',
    content: string,
    metadata?: Record<string, any>
  ): Promise<MessageEntity> {
    const message = await this.prisma.message.create({
      data: {
        conversationId,
        role,
        content,
        metadata: metadata || null,
      },
    });

    return PrismaMessageMapper.toDomain(message);
  }

  async findByConversationId(conversationId: string): Promise<MessageEntity[]> {
    const messages = await this.prisma.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: 'asc' },
    });

    return messages.map(PrismaMessageMapper.toDomain);
  }
}

