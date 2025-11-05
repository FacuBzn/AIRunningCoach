import { Injectable, Inject, UnauthorizedException } from '@nestjs/common';
import { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { IPasswordService } from '../ports/password.service.interface';
import { ITokenService } from '../ports/token.service.interface';

export interface LoginUserDto {
  email: string;
  password: string;
}

export interface LoginUserResult {
  user: {
    id: string;
    email: string;
    goal?: string;
    level?: string;
  };
  accessToken: string;
  refreshToken: string;
}

/**
 * Login User Use Case
 * Handles user authentication business logic
 */
@Injectable()
export class LoginUserUseCase {
  constructor(
    @Inject('IUserRepository')
    private readonly userRepository: IUserRepository,
    @Inject('IPasswordService')
    private readonly passwordService: IPasswordService,
    @Inject('ITokenService')
    private readonly tokenService: ITokenService,
  ) {}

  async execute(dto: LoginUserDto): Promise<LoginUserResult> {
    // Find user by email
    const user = await this.userRepository.findByEmail(dto.email.toLowerCase());
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Verify password
    const isPasswordValid = await this.passwordService.compare(dto.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Generate tokens
    const accessToken = this.tokenService.generateAccessToken(user.id, user.email);
    const refreshToken = this.tokenService.generateRefreshToken(user.id);

    // Store refresh token
    const refreshTokenExpiresAt = new Date();
    refreshTokenExpiresAt.setDate(refreshTokenExpiresAt.getDate() + 7); // 7 days
    await this.userRepository.storeRefreshToken(user.id, refreshToken, refreshTokenExpiresAt);

    return {
      user: user.toPublic(),
      accessToken,
      refreshToken,
    };
  }
}

