/**
 * Gemini Service Interface
 * Defines the contract for AI interactions with Gemini
 */
export interface IGeminiService {
  /**
   * Generate a response from the AI coach
   * @param userMessage - The user's message
   * @param conversationHistory - Previous messages in the conversation
   * @param userContext - User profile and training data
   * @returns AI response with potential plan adjustments
   */
  generateResponse(
    userMessage: string,
    conversationHistory: Array<{ role: string; content: string }>,
    userContext: {
      goal: string;
      level: string;
      activePlan?: any;
      recentSessions?: any[];
    }
  ): Promise<{
    response: string;
    requiresPlanAdjustment?: boolean;
    suggestedAdjustment?: any;
  }>;
}

