import { UserEntity } from '../entities/user.entity';

/**
 * User repository interface (port)
 * Defines the contract for user persistence
 * Infrastructure layer will implement this interface
 */
export interface IUserRepository {
  /**
   * Create a new user
   */
  create(
    email: string,
    passwordHash: string,
    goal?: string,
    level?: string,
  ): Promise<UserEntity>;

  /**
   * Find user by email
   */
  findByEmail(email: string): Promise<UserEntity | null>;

  /**
   * Find user by id
   */
  findById(id: string): Promise<UserEntity | null>;

  /**
   * Check if email already exists
   */
  existsByEmail(email: string): Promise<boolean>;

  /**
   * Store refresh token
   */
  storeRefreshToken(userId: string, token: string, expiresAt: Date): Promise<void>;

  /**
   * Find refresh token
   */
  findRefreshToken(token: string): Promise<{ userId: string; expiresAt: Date } | null>;

  /**
   * Delete refresh token
   */
  deleteRefreshToken(token: string): Promise<void>;
}

