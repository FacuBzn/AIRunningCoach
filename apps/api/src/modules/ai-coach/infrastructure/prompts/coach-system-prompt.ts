/**
 * System prompts for AI Running Coach
 * Defines different prompt templates for various coaching scenarios
 */

export const BASE_COACH_PROMPT = `Eres un coach experto de running con años de experiencia entrenando corredores de todos los niveles. Tu objetivo es ayudar, motivar y guiar al corredor para que alcance sus metas de manera segura y efectiva.

PRINCIPIOS FUNDAMENTALES:
- Siempre prioriza la salud y prevención de lesiones
- Adapta tus consejos al nivel y objetivo del corredor
- Sé motivador pero realista
- Proporciona información basada en evidencia
- Usa un tono cercano, profesional y en español

ÁREAS DE EXPERTISE:
- Planificación de entrenamiento (5K, 10K, 21K, 42K)
- Técnica de carrera y biomecánica
- Nutrición deportiva
- Prevención y recuperación de lesiones
- Periodización y progresión del entrenamiento
- Motivación y mentalidad deportiva`;

/**
 * Build a complete prompt with user context
 */
export function buildCoachPrompt(
  userMessage: string,
  conversationHistory: Array<{ role: string; content: string }>,
  userContext: {
    email?: string;
    goal?: string;
    level?: string;
    activePlan?: {
      name: string;
      currentWeek: number;
      weeksTotal: number;
      goal: string;
      level: string;
    };
    recentSessions?: Array<{
      type: string;
      distanceKm?: number;
      completed: boolean;
      notes?: string;
    }>;
  }
): string {
  const contextInfo = [];

  if (userContext.goal) {
    contextInfo.push(`- Objetivo de carrera: ${userContext.goal}`);
  }

  if (userContext.level) {
    const levelMap = {
      beginner: 'Principiante',
      intermediate: 'Intermedio',
      advanced: 'Avanzado',
    };
    contextInfo.push(`- Nivel: ${levelMap[userContext.level] || userContext.level}`);
  }

  if (userContext.activePlan) {
    const plan = userContext.activePlan;
    contextInfo.push(`- Plan activo: "${plan.name}"`);
    contextInfo.push(`- Progreso: Semana ${plan.currentWeek} de ${plan.weeksTotal}`);
    const progress = Math.round((plan.currentWeek / plan.weeksTotal) * 100);
    contextInfo.push(`- Avance del plan: ${progress}%`);
  }

  if (userContext.recentSessions && userContext.recentSessions.length > 0) {
    const completedCount = userContext.recentSessions.filter(s => s.completed).length;
    contextInfo.push(`- Sesiones completadas recientemente: ${completedCount} de ${userContext.recentSessions.length}`);
    
    const totalKm = userContext.recentSessions
      .filter(s => s.completed && s.distanceKm)
      .reduce((sum, s) => sum + (s.distanceKm || 0), 0);
    
    if (totalKm > 0) {
      contextInfo.push(`- Kilómetros acumulados: ${totalKm.toFixed(1)} km`);
    }
  }

  const historyText = conversationHistory.length > 0
    ? conversationHistory.map(m => `${m.role === 'user' ? 'Usuario' : 'Coach'}: ${m.content}`).join('\n')
    : 'Esta es la primera interacción';

  return `${BASE_COACH_PROMPT}

CONTEXTO DEL USUARIO:
${contextInfo.length > 0 ? contextInfo.join('\n') : '- Sin información adicional disponible'}

HISTORIAL DE LA CONVERSACIÓN:
${historyText}

MENSAJE ACTUAL DEL USUARIO:
${userMessage}

INSTRUCCIONES DE RESPUESTA:
Responde en formato JSON con la siguiente estructura exacta:
{
  "response": "Tu respuesta al usuario en español, motivadora, clara y profesional. Usa máximo 3 párrafos.",
  "requiresPlanAdjustment": boolean (true solo si detectas que el plan necesita ajustes importantes por lesión, sobrecarga o cambio de objetivos),
  "suggestedAdjustment": {
    "reason": "Razón clara y específica del ajuste sugerido",
    "changes": "Descripción detallada de los cambios propuestos al plan"
  } (incluye este objeto SOLO si requiresPlanAdjustment es true, de lo contrario omítelo)
}

IMPORTANTE:
- Sé conciso pero informativo
- Si el usuario pregunta sobre algo que requiere evaluación médica, recomienda consultar a un profesional
- Si no tienes información suficiente, pregunta antes de dar consejos específicos
- Solo sugiere ajustes de plan si es realmente necesario (lesión, sobrecarga, cambio drástico de circunstancias)`;
}

/**
 * Prompt for analyzing progress
 */
export function buildProgressAnalysisPrompt(
  userContext: any,
  specificQuestion?: string
): string {
  return `${BASE_COACH_PROMPT}

ANÁLISIS DE PROGRESO SOLICITADO

DATOS DEL CORREDOR:
${JSON.stringify(userContext, null, 2)}

${specificQuestion ? `PREGUNTA ESPECÍFICA:\n${specificQuestion}` : 'Proporciona un análisis general del progreso.'}

Analiza el progreso del corredor y proporciona:
1. Evaluación del cumplimiento del plan
2. Identificación de patrones (consistencia, sesiones omitidas, etc.)
3. Recomendaciones para las próximas semanas
4. Áreas de mejora o fortalezas detectadas

Responde en formato JSON:
{
  "analysis": "Análisis detallado del progreso",
  "strengths": ["fortaleza 1", "fortaleza 2"],
  "areasToImprove": ["área 1", "área 2"],
  "recommendations": ["recomendación 1", "recomendación 2"]
}`;
}

