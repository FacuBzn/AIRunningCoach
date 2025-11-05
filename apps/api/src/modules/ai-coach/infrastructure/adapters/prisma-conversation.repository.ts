import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/shared/infrastructure/database/prisma.service';
import { IConversationRepository } from '../../domain/repositories/conversation.repository.interface';
import { ConversationEntity } from '../../domain/entities/conversation.entity';
import { PrismaConversationMapper } from '../persistence/prisma-conversation.mapper';

/**
 * Prisma implementation of conversation repository
 */
@Injectable()
export class PrismaConversationRepository implements IConversationRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, title: string): Promise<ConversationEntity> {
    const conversation = await this.prisma.conversation.create({
      data: {
        userId,
        title,
      },
    });

    return PrismaConversationMapper.toDomain(conversation);
  }

  async findByUserId(userId: string): Promise<ConversationEntity[]> {
    const conversations = await this.prisma.conversation.findMany({
      where: { userId },
      orderBy: { updatedAt: 'desc' },
    });

    return conversations.map(PrismaConversationMapper.toDomain);
  }

  async findById(id: string): Promise<ConversationEntity | null> {
    const conversation = await this.prisma.conversation.findUnique({
      where: { id },
    });

    return conversation ? PrismaConversationMapper.toDomain(conversation) : null;
  }

  async delete(id: string): Promise<void> {
    await this.prisma.conversation.delete({
      where: { id },
    });
  }
}

