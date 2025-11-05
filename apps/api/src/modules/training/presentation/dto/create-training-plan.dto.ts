import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsIn } from 'class-validator';

export class CreateTrainingPlanDto {
  @ApiProperty({
    description: 'Training goal',
    example: '10K',
    enum: ['5K', '10K', '21K', '42K'],
  })
  @IsString()
  @IsIn(['5K', '10K', '21K', '42K'])
  goal: string;

  @ApiProperty({
    description: 'Runner level',
    example: 'beginner',
    enum: ['beginner', 'intermediate', 'advanced'],
  })
  @IsString()
  @IsIn(['beginner', 'intermediate', 'advanced'])
  level: string;
}

