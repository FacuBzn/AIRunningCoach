import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module';
import { TrainingModule } from './modules/training/training.module';
import { AiCoachModule } from './modules/ai-coach/ai-coach.module';
import { PrismaService } from './shared/infrastructure/database/prisma.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '../../.env'],
    }),
    AuthModule,
    TrainingModule,
    AiCoachModule,
  ],
  providers: [PrismaService],
  exports: [PrismaService],
})
export class AppModule {}

