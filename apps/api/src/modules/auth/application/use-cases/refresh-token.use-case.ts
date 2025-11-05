import { Injectable, Inject, UnauthorizedException } from '@nestjs/common';
import { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { ITokenService } from '../ports/token.service.interface';

export interface RefreshTokenDto {
  refreshToken: string;
}

export interface RefreshTokenResult {
  accessToken: string;
}

/**
 * Refresh Token Use Case
 * Handles access token refresh logic
 */
@Injectable()
export class RefreshTokenUseCase {
  constructor(
    @Inject('IUserRepository')
    private readonly userRepository: IUserRepository,
    @Inject('ITokenService')
    private readonly tokenService: ITokenService,
  ) {}

  async execute(dto: RefreshTokenDto): Promise<RefreshTokenResult> {
    // Verify refresh token
    let payload: { userId: string };
    try {
      payload = this.tokenService.verifyRefreshToken(dto.refreshToken);
    } catch (error) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    // Check if refresh token exists in database
    const storedToken = await this.userRepository.findRefreshToken(dto.refreshToken);
    if (!storedToken) {
      throw new UnauthorizedException('Refresh token not found');
    }

    // Check if token is expired
    if (storedToken.expiresAt < new Date()) {
      await this.userRepository.deleteRefreshToken(dto.refreshToken);
      throw new UnauthorizedException('Refresh token expired');
    }

    // Get user
    const user = await this.userRepository.findById(payload.userId);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    // Generate new access token
    const accessToken = this.tokenService.generateAccessToken(user.id, user.email);

    return {
      accessToken,
    };
  }
}

