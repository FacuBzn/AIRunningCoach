import { Injectable, Inject, ConflictException, BadRequestException } from '@nestjs/common';
import { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { IPasswordService } from '../ports/password.service.interface';
import { ITokenService } from '../ports/token.service.interface';
import { Email } from '../../domain/value-objects/email.vo';
import { Password } from '../../domain/value-objects/password.vo';

export interface RegisterUserDto {
  email: string;
  password: string;
  goal?: string;
  level?: string;
}

export interface RegisterUserResult {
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
 * Register User Use Case
 * Handles user registration business logic
 */
@Injectable()
export class RegisterUserUseCase {
  constructor(
    @Inject('IUserRepository')
    private readonly userRepository: IUserRepository,
    @Inject('IPasswordService')
    private readonly passwordService: IPasswordService,
    @Inject('ITokenService')
    private readonly tokenService: ITokenService,
  ) {}

  async execute(dto: RegisterUserDto): Promise<RegisterUserResult> {
    // Validate email and password using value objects
    let email: Email;
    let password: Password;

    try {
      email = new Email(dto.email);
    } catch (error) {
      throw new BadRequestException('Invalid email format');
    }

    try {
      password = new Password(dto.password);
    } catch (error) {
      throw new BadRequestException(
        'Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, and one number'
      );
    }

    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(email.getValue());
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    // Hash password
    const passwordHash = await this.passwordService.hash(password.getValue());

    // Create user
    const user = await this.userRepository.create(
      email.getValue(),
      passwordHash,
      dto.goal,
      dto.level,
    );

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

