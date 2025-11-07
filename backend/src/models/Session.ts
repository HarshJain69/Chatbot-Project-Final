import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  tokenCount?: number;
  model?: string;
}

export interface ISession extends Document {
  userId: Types.ObjectId;
  sessionId: string;
  provider: 'openai' | 'dialogflow' | 'gemini';
  model: string;
  messages: IMessage[];
  metadata: {
    totalTokens: number;
    totalCost: number;
    messageCount: number;
  };
  systemPrompt?: string;
  temperature?: number;
  maxTokens?: number;
  isActive: boolean;
  lastActivity: Date;
  expiresAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const MessageSchema = new Schema<IMessage>(
  {
    role: {
      type: String,
      enum: ['user', 'assistant', 'system'],
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
    tokenCount: {
      type: Number,
      default: 0,
    },
    model: {
      type: String,
    },
  },
  { _id: false }
);

const SessionSchema = new Schema<ISession>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    sessionId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    provider: {
      type: String,
      enum: ['openai', 'dialogflow', 'gemini'],
      required: true,
    },
    model: {
      type: String,
      required: true,
    },
    messages: [MessageSchema],
    metadata: {
      totalTokens: {
        type: Number,
        default: 0,
      },
      totalCost: {
        type: Number,
        default: 0,
      },
      messageCount: {
        type: Number,
        default: 0,
      },
    },
    systemPrompt: {
      type: String,
    },
    temperature: {
      type: Number,
      default: 0.7,
    },
    maxTokens: {
      type: Number,
      default: 2000,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    lastActivity: {
      type: Date,
      default: Date.now,
    },
    expiresAt: {
      type: Date,
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// TTL index for automatic cleanup of expired sessions
SessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// Compound index for user sessions
SessionSchema.index({ userId: 1, isActive: 1, lastActivity: -1 });

export const Session = mongoose.model<ISession>('Session', SessionSchema);
