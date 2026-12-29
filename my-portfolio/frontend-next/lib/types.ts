export interface Chunk { id?: string; content: string; source?: string; score: number }

export interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: string;
  metadata?: { chunks?: Chunk[] };
  isDefaultMessage?: boolean;
}

export interface BotReply { answer: string; retrieved_chunks?: Chunk[] }
