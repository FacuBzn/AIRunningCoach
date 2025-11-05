import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsString, IsOptional, Min } from 'class-validator';

export class CompleteSessionDto {
  @ApiPropertyOptional({
    description: 'Actual distance run in kilometers',
    example: 10.5,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  actualDistanceKm?: number;

  @ApiPropertyOptional({
    description: 'Actual duration in minutes',
    example: 60,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  actualDurationMinutes?: number;

  @ApiPropertyOptional({
    description: 'Additional notes about the session',
    example: 'Felt great! Weather was perfect.',
  })
  @IsOptional()
  @IsString()
  notes?: string;
}

