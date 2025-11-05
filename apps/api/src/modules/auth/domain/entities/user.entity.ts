import { BaseEntity } from '@/shared/domain/base.entity';

/**
 * User domain entity (pure domain logic, no external dependencies)
 */
export class UserEntity extends BaseEntity {
  constructor(
    id: string,
    createdAt: Date,
    updatedAt: Date,
    public readonly email: string,
    public readonly passwordHash: string,
    public readonly goal?: string,
    public readonly level?: string,
  ) {
    super(id, createdAt, updatedAt);
  }

  /**
   * Check if user has completed their profile
   */
  hasCompleteProfile(): boolean {
    return !!this.goal && !!this.level;
  }

  /**
   * Get user without sensitive information
   */
  toPublic() {
    return {
      id: this.id,
      email: this.email,
      goal: this.goal,
      level: this.level,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}

