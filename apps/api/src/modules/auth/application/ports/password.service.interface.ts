/**
 * Password service interface (port)
 * Defines the contract for password hashing operations
 */
export interface IPasswordService {
  /**
   * Hash a plain password
   */
  hash(plainPassword: string): Promise<string>;

  /**
   * Compare plain password with hashed password
   */
  compare(plainPassword: string, hashedPassword: string): Promise<boolean>;
}

