import { Controller, Post, Get, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../auth/presentation/guards/jwt-auth.guard';
import { CreateConversationDto } from '../dto/create-conversation.dto';
import { SendMessageDto } from '../dto/send-message.dto';
import { CreateConversationUseCase } from '../../application/use-cases/create-conversation.use-case';
import { GetUserConversationsUseCase } from '../../application/use-cases/get-user-conversations.use-case';
import { GetConversationMessagesUseCase } from '../../application/use-cases/get-conversation-messages.use-case';
import { SendMessageUseCase } from '../../application/use-cases/send-message.use-case';

/**
 * AI Coach Controller
 * Handles HTTP requests for AI coaching conversations
 */
@ApiTags('ai-coach')
@Controller('ai-coach')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class AiCoachController {
  constructor(
    private readonly createConversationUseCase: CreateConversationUseCase,
    private readonly getUserConversationsUseCase: GetUserConversationsUseCase,
    private readonly getConversationMessagesUseCase: GetConversationMessagesUseCase,
    private readonly sendMessageUseCase: SendMessageUseCase,
  ) {}

  @Post('conversations')
  @ApiOperation({ summary: 'Create a new conversation with AI coach' })
  @ApiResponse({ status: 201, description: 'Conversation created successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async createConversation(
    @Request() req: any,
    @Body() dto: CreateConversationDto,
  ) {
    return this.createConversationUseCase.execute(req.user.userId, dto.title);
  }

  @Get('conversations')
  @ApiOperation({ summary: 'Get all conversations for authenticated user' })
  @ApiResponse({ status: 200, description: 'Conversations retrieved successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async getUserConversations(@Request() req: any) {
    return this.getUserConversationsUseCase.execute(req.user.userId);
  }

  @Get('conversations/:id/messages')
  @ApiOperation({ summary: 'Get all messages in a conversation' })
  @ApiResponse({ status: 200, description: 'Messages retrieved successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 404, description: 'Conversation not found' })
  async getConversationMessages(
    @Request() req: any,
    @Param('id') conversationId: string,
  ) {
    return this.getConversationMessagesUseCase.execute(
      conversationId,
      req.user.userId,
    );
  }

  @Post('conversations/:id/messages')
  @ApiOperation({ summary: 'Send a message and get AI response' })
  @ApiResponse({ status: 201, description: 'Message sent and response received' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 404, description: 'Conversation not found' })
  async sendMessage(
    @Request() req: any,
    @Param('id') conversationId: string,
    @Body() dto: SendMessageDto,
  ) {
    return this.sendMessageUseCase.execute(
      conversationId,
      req.user.userId,
      dto.content,
    );
  }

  @Delete('conversations/:id')
  @ApiOperation({ summary: 'Delete a conversation (not implemented)' })
  @ApiResponse({ status: 200, description: 'Conversation deleted' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async deleteConversation(
    @Request() req: any,
    @Param('id') conversationId: string,
  ) {
    // Placeholder for future implementation
    return { message: 'Delete conversation feature coming soon' };
  }
}

