import { User as PrismaUser } from '@ai-running-coach/database';
import { UserEntity } from '../../domain/entities/user.entity';

/**
 * Mapper between Prisma User model and User domain entity
 * Keeps domain layer independent from infrastructure
 */
export class PrismaUserMapper {
  static toDomain(prismaUser: PrismaUser): UserEntity {
    return new UserEntity(
      prismaUser.id,
      prismaUser.createdAt,
      prismaUser.updatedAt,
      prismaUser.email,
      prismaUser.passwordHash,
      prismaUser.goal || undefined,
      prismaUser.level || undefined,
    );
  }
}

