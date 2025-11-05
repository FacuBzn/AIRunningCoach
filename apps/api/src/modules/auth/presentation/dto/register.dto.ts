import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength, IsOptional, IsIn } from 'class-validator';

export class RegisterDto {
  @ApiProperty({
    description: 'User email address',
    example: 'runner@example.com',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'User password (min 8 characters, must contain uppercase, lowercase, and number)',
    example: 'SecurePass123!',
    minLength: 8,
  })
  @IsString()
  @MinLength(8)
  password: string;

  @ApiPropertyOptional({
    description: 'Training goal',
    example: '10K',
    enum: ['5K', '10K', '21K'],
  })
  @IsOptional()
  @IsIn(['5K', '10K', '21K'])
  goal?: string;

  @ApiPropertyOptional({
    description: 'Running level',
    example: 'beginner',
    enum: ['beginner', 'intermediate', 'advanced'],
  })
  @IsOptional()
  @IsIn(['beginner', 'intermediate', 'advanced'])
  level?: string;
}

