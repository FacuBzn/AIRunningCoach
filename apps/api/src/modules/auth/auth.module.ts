import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PrismaService } from '@/shared/infrastructure/database/prisma.service';

// Presentation Layer
import { AuthController } from './presentation/controllers/auth.controller';
import { JwtStrategy } from './presentation/strategies/jwt.strategy';

// Application Layer (Use Cases)
import { RegisterUserUseCase } from './application/use-cases/register-user.use-case';
import { LoginUserUseCase } from './application/use-cases/login-user.use-case';
import { RefreshTokenUseCase } from './application/use-cases/refresh-token.use-case';
import { GetUserProfileUseCase } from './application/use-cases/get-user-profile.use-case';

// Infrastructure Layer (Adapters)
import { PrismaUserRepository } from './infrastructure/adapters/prisma-user.repository';
import { BcryptPasswordService } from './infrastructure/adapters/bcrypt-password.service';
import { JwtTokenService } from './infrastructure/adapters/jwt-token.service';

/**
 * Auth Module
 * Configures dependency injection for hexagonal architecture
 * 
 * Architecture layers:
 * - Presentation: Controllers, DTOs, Guards
 * - Application: Use Cases
 * - Domain: Entities, Value Objects, Repository Interfaces
 * - Infrastructure: Adapters (Prisma, Bcrypt, JWT)
 */
@Module({
  imports: [
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: {
          expiresIn: configService.get<string>('JWT_EXPIRATION', '15m'),
        },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    // Passport Strategy
    JwtStrategy,

    // Use Cases (Application Layer)
    RegisterUserUseCase,
    LoginUserUseCase,
    RefreshTokenUseCase,
    GetUserProfileUseCase,

    // Infrastructure Adapters (implementing ports)
    {
      provide: 'IUserRepository',
      useClass: PrismaUserRepository,
    },
    {
      provide: 'IPasswordService',
      useClass: BcryptPasswordService,
    },
    {
      provide: 'ITokenService',
      useClass: JwtTokenService,
    },

    // Shared services
    PrismaService,
  ],
  exports: [
    'IUserRepository',
    'IPasswordService',
    'ITokenService',
  ],
})
export class AuthModule {}

