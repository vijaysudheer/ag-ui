export interface Agent {
  id: string;
  name: string;
  description: string;
  capabilities: string[];
  status: 'online' | 'offline' | 'busy';
  createdAt: Date;
}

export interface Message {
  id: string;
  agentId: string | null; // null for user messages
  agentName: string;
  content: string;
  timestamp: Date;
  type: 'user' | 'agent';
}

export interface ChatSession {
  id: string;
  messages: Message[];
  activeAgents: string[]; // agent IDs
}

