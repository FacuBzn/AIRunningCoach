import { Controller, Post, Get, Patch, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../auth/presentation/guards/jwt-auth.guard';
import { CreateTrainingPlanDto } from '../dto/create-training-plan.dto';
import { CompleteSessionDto } from '../dto/complete-session.dto';
import { CreateTrainingPlanUseCase } from '../../application/use-cases/create-training-plan.use-case';
import { GetUserTrainingPlansUseCase } from '../../application/use-cases/get-user-training-plans.use-case';
import { GetWeekSessionsUseCase } from '../../application/use-cases/get-week-sessions.use-case';
import { CompleteSessionUseCase } from '../../application/use-cases/complete-session.use-case';

/**
 * Training Controller
 * Handles HTTP requests for training plans and sessions
 */
@ApiTags('training')
@Controller('training')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class TrainingController {
  constructor(
    private readonly createTrainingPlanUseCase: CreateTrainingPlanUseCase,
    private readonly getUserTrainingPlansUseCase: GetUserTrainingPlansUseCase,
    private readonly getWeekSessionsUseCase: GetWeekSessionsUseCase,
    private readonly completeSessionUseCase: CompleteSessionUseCase,
  ) {}

  @Post('plans')
  @ApiOperation({ summary: 'Create a new training plan' })
  @ApiResponse({ status: 201, description: 'Training plan created successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async createPlan(@Request() req: any, @Body() dto: CreateTrainingPlanDto) {
    return this.createTrainingPlanUseCase.execute({
      userId: req.user.userId,
      goal: dto.goal,
      level: dto.level,
    });
  }

  @Get('plans')
  @ApiOperation({ summary: 'Get all training plans for authenticated user' })
  @ApiResponse({ status: 200, description: 'Training plans retrieved successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async getUserPlans(@Request() req: any) {
    return this.getUserTrainingPlansUseCase.execute(req.user.userId);
  }

  @Get('plans/:planId/weeks/:weekNumber/sessions')
  @ApiOperation({ summary: 'Get sessions for a specific week' })
  @ApiResponse({ status: 200, description: 'Sessions retrieved successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async getWeekSessions(
    @Param('planId') planId: string,
    @Param('weekNumber') weekNumber: string,
  ) {
    return this.getWeekSessionsUseCase.execute(planId, parseInt(weekNumber));
  }

  @Patch('sessions/:sessionId/complete')
  @ApiOperation({ summary: 'Mark a session as completed' })
  @ApiResponse({ status: 200, description: 'Session completed successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 404, description: 'Session not found' })
  async completeSession(
    @Param('sessionId') sessionId: string,
    @Body() dto: CompleteSessionDto,
  ) {
    return this.completeSessionUseCase.execute({
      sessionId,
      ...dto,
    });
  }
}

