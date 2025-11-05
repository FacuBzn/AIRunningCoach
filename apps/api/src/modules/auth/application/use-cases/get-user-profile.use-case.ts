import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { IUserRepository } from '../../domain/repositories/user.repository.interface';

export interface GetUserProfileResult {
  id: string;
  email: string;
  goal?: string;
  level?: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Get User Profile Use Case
 * Retrieves authenticated user profile
 */
@Injectable()
export class GetUserProfileUseCase {
  constructor(
    @Inject('IUserRepository')
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(userId: string): Promise<GetUserProfileResult> {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user.toPublic();
  }
}

