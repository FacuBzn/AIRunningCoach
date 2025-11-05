/**
 * Base entity with common properties
 * All domain entities should extend this class
 */
export abstract class BaseEntity {
  constructor(
    public readonly id: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  equals(entity: BaseEntity): boolean {
    if (!(entity instanceof BaseEntity)) {
      return false;
    }
    return this.id === entity.id;
  }
}

