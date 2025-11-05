import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export interface TrainingPlan {
  id: string;
  userId: string;
  name: string;
  goal: string;
  level: string;
  weeksTotal: number;
  currentWeek: number;
  isActive: boolean;
  completionPercentage: number;
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Session {
  id: string;
  trainingPlanId: string;
  weekNumber: number;
  dayOfWeek: number;
  dayName: string;
  type: string;
  typeDisplay: string;
  distanceKm?: number;
  durationMinutes?: number;
  paceMinPerKm?: string;
  description?: string;
  completed: boolean;
  completedAt?: string;
  actualDistanceKm?: number;
  actualDurationMinutes?: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export const trainingService = {
  async createPlan(goal: string, level: string): Promise<TrainingPlan> {
    const response = await api.post<TrainingPlan>('/training/plans', {
      goal,
      level,
    });
    return response.data;
  },

  async getUserPlans(): Promise<TrainingPlan[]> {
    const response = await api.get<TrainingPlan[]>('/training/plans');
    return response.data;
  },

  async getWeekSessions(planId: string, weekNumber: number): Promise<Session[]> {
    const response = await api.get<Session[]>(
      `/training/plans/${planId}/weeks/${weekNumber}/sessions`
    );
    return response.data;
  },

  async completeSession(
    sessionId: string,
    data: {
      actualDistanceKm?: number;
      actualDurationMinutes?: number;
      notes?: string;
    }
  ): Promise<Session> {
    const response = await api.patch<Session>(
      `/training/sessions/${sessionId}/complete`,
      data
    );
    return response.data;
  },
};

