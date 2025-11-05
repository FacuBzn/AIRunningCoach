import { BaseEntity } from '@/shared/domain/base.entity';

/**
 * Session domain entity
 */
export class SessionEntity extends BaseEntity {
  constructor(
    id: string,
    createdAt: Date,
    updatedAt: Date,
    public readonly trainingPlanId: string,
    public readonly weekNumber: number,
    public readonly dayOfWeek: number,
    public readonly type: string,
    public readonly distanceKm?: number,
    public readonly durationMinutes?: number,
    public readonly paceMinPerKm?: string,
    public readonly description?: string,
    public readonly completed: boolean = false,
    public readonly completedAt?: Date,
    public readonly actualDistanceKm?: number,
    public readonly actualDurationMinutes?: number,
    public readonly notes?: string,
  ) {
    super(id, createdAt, updatedAt);
  }

  /**
   * Get day name
   */
  getDayName(): string {
    const days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
    return days[this.dayOfWeek - 1] || 'Unknown';
  }

  /**
   * Get type display name
   */
  getTypeDisplayName(): string {
    const types: Record<string, string> = {
      easy_run: 'Carrera Suave',
      intervals: 'Intervalos',
      tempo: 'Tempo Run',
      long_run: 'Carrera Larga',
      rest: 'Descanso',
    };
    return types[this.type] || this.type;
  }

  /**
   * Get public representation
   */
  toPublic() {
    return {
      id: this.id,
      trainingPlanId: this.trainingPlanId,
      weekNumber: this.weekNumber,
      dayOfWeek: this.dayOfWeek,
      dayName: this.getDayName(),
      type: this.type,
      typeDisplay: this.getTypeDisplayName(),
      distanceKm: this.distanceKm,
      durationMinutes: this.durationMinutes,
      paceMinPerKm: this.paceMinPerKm,
      description: this.description,
      completed: this.completed,
      completedAt: this.completedAt,
      actualDistanceKm: this.actualDistanceKm,
      actualDurationMinutes: this.actualDurationMinutes,
      notes: this.notes,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}

