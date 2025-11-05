import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { IGeminiService } from '../../application/ports/gemini.service.interface';
import { buildCoachPrompt } from '../prompts/coach-system-prompt';

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
  responseId?: string;
  modelVersion?: string;
}

/**
 * Gemini AI Service
 * Handles communication with Google's Gemini AI API
 */
@Injectable()
export class GeminiAIService implements IGeminiService {
  private readonly logger = new Logger(GeminiAIService.name);
  private readonly apiKey: string;
  private readonly model = 'gemini-2.0-flash-lite';

  constructor(private readonly configService: ConfigService) {
    this.apiKey = this.configService.get<string>('GEMINI_API_KEY');
    
    if (!this.apiKey) {
      this.logger.warn('GEMINI_API_KEY not configured');
    }
  }

  async generateResponse(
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
  }> {
    if (!this.apiKey) {
      throw new Error('Gemini API Key is not configured');
    }

    const prompt = buildCoachPrompt(userMessage, conversationHistory, userContext);
    
    this.logger.debug('Generating response with Gemini', {
      model: this.model,
      userMessageLength: userMessage.length,
      historyLength: conversationHistory.length,
    });

    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${this.model}:generateContent?key=${this.apiKey}`;
      
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: prompt }]
          }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1024,
            responseMimeType: 'application/json',
          },
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        this.logger.error('Gemini API error', {
          status: response.status,
          errorText,
        });
        
        throw new Error(`Gemini API error: ${response.status} - ${errorText}`);
      }

      const json: GeminiResponse = await response.json();
      
      this.logger.debug('Gemini API response received', {
        responseId: json.responseId,
        modelVersion: json.modelVersion,
      });

      const text = json?.candidates?.[0]?.content?.parts?.[0]?.text || '';

      if (!text || text.trim() === '') {
        this.logger.warn('Empty response from Gemini');
        throw new Error('Empty response from Gemini AI');
      }

      this.logger.debug('Extracted text from response', {
        textLength: text.length,
      });

      // Parse JSON response
      try {
        let parsed = JSON.parse(text);
        
        // Handle if response is an array
        if (Array.isArray(parsed) && parsed.length > 0) {
          parsed = parsed[0];
        }

        // Validate response structure
        if (!parsed.response || typeof parsed.response !== 'string') {
          throw new Error('Invalid response structure: missing "response" field');
        }

        this.logger.log('Successfully generated coach response', {
          hasAdjustment: !!parsed.requiresPlanAdjustment,
        });

        return {
          response: parsed.response,
          requiresPlanAdjustment: parsed.requiresPlanAdjustment || false,
          suggestedAdjustment: parsed.suggestedAdjustment || null,
        };
      } catch (parseError) {
        const error = parseError as Error;
        this.logger.error('Failed to parse Gemini response', error.stack, {
          rawText: text,
        });
        
        // Fallback: return raw text if JSON parsing fails
        return {
          response: text,
          requiresPlanAdjustment: false,
        };
      }
    } catch (error) {
      const err = error as Error;
      this.logger.error('Error calling Gemini API', err.stack);
      throw err;
    }
  }
}

