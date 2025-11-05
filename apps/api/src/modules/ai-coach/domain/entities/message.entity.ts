/**
 * Message Entity
 * Represents a single message in a conversation
 */
export class MessageEntity {
  constructor(
    public readonly id: string,
    public readonly conversationId: string,
    public readonly role: 'user' | 'assistant',
    public readonly content: string,
    public readonly metadata: Record<string, any> | null,
    public readonly createdAt: Date,
  ) {}

  /**
   * Returns a public representation of the message
   */
  toPublic() {
    return {
      id: this.id,
      role: this.role,
      content: this.content,
      metadata: this.metadata,
      createdAt: this.createdAt,
    };
  }
}

