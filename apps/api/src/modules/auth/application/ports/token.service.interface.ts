/**
 * Token service interface (port)
 * Defines the contract for JWT token operations
 */
export interface ITokenService {
  /**
   * Generate access token
   */
  generateAccessToken(userId: string, email: string): string;

  /**
   * Generate refresh token
   */
  generateRefreshToken(userId: string): string;

  /**
   * Verify access token
   */
  verifyAccessToken(token: string): { userId: string; email: string };

  /**
   * Verify refresh token
   */
  verifyRefreshToken(token: string): { userId: string };
}

