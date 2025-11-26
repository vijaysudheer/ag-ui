// AG-UI Protocol Types
export interface Agent {
  id: string;
  name: string;
  description: string;
  capabilities: string[];
  url: string; // AG-UI endpoint URL
  status: 'online' | 'offline' | 'busy';
  createdAt: Date;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface AgentConnection {
  agentId: string;
  threadId: string;
  url: string;
}

// AG-UI Event Types
export enum EventType {
  RUN_STARTED = 'run_started',
  RUN_FINISHED = 'run_finished',
  RUN_ERROR = 'run_error',
  TEXT_MESSAGE_START = 'text_message_start',
  TEXT_MESSAGE_CONTENT = 'text_message_content',
  TEXT_MESSAGE_END = 'text_message_end',
  TOOL_CALL_START = 'tool_call_start',
  TOOL_CALL_ARGS = 'tool_call_args',
  TOOL_CALL_END = 'tool_call_end',
}

export interface AgentEvent {
  type: EventType;
  delta?: string;
  content?: string;
  [key: string]: any;
}

