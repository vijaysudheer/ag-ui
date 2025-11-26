import { Message, AgentEvent, EventType } from '../types';

/**
 * AG-UI Protocol Service
 * Handles communication with agents using the AG-UI protocol
 */

export interface AgentRequest {
  messages: Array<{ role: string; content: string }>;
  thread_id?: string;
  stream?: boolean;
}

export interface AgentResponse {
  messages: Array<{ role: string; content: string }>;
  thread_id: string;
}

/**
 * Send a message to an agent using the AG-UI protocol
 * @param agentUrl The AG-UI endpoint URL
 * @param messages The conversation history
 * @param threadId Optional thread ID for conversation continuity
 * @param onEvent Callback for streaming events
 */
export async function sendMessageToAgent(
  agentUrl: string,
  messages: Message[],
  threadId?: string,
  onEvent?: (event: AgentEvent) => void
): Promise<AgentResponse> {
  const requestBody: AgentRequest = {
    messages: messages.map((m) => ({
      role: m.role,
      content: m.content,
    })),
    thread_id: threadId,
    stream: !!onEvent, // Enable streaming if event handler is provided
  };

  const response = await fetch(agentUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    throw new Error(`Agent request failed: ${response.statusText}`);
  }

  // Handle streaming response
  if (onEvent && response.body) {
    return handleStreamingResponse(response, onEvent);
  }

  // Handle non-streaming response
  return response.json();
}

/**
 * Handle streaming response using Server-Sent Events
 */
async function handleStreamingResponse(
  response: Response,
  onEvent: (event: AgentEvent) => void
): Promise<AgentResponse> {
  const reader = response.body!.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let fullContent = '';
  let threadId = '';

  try {
    while (true) {
      const { done, value } = await reader.read();
      
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (!line.trim() || !line.startsWith('data: ')) continue;

        const data = line.slice(6); // Remove 'data: ' prefix
        
        if (data === '[DONE]') {
          onEvent({ type: EventType.RUN_FINISHED });
          continue;
        }

        try {
          const event: AgentEvent = JSON.parse(data);
          
          // Track thread ID
          if (event.thread_id) {
            threadId = event.thread_id;
          }

          // Accumulate content
          if (event.type === EventType.TEXT_MESSAGE_CONTENT && event.delta) {
            fullContent += event.delta;
          }

          onEvent(event);
        } catch (e) {
          console.error('Failed to parse event:', e);
        }
      }
    }
  } finally {
    reader.releaseLock();
  }

  return {
    messages: [
      {
        role: 'assistant',
        content: fullContent,
      },
    ],
    thread_id: threadId,
  };
}

/**
 * Create a new conversation thread
 */
export function createThread(): string {
  return crypto.randomUUID();
}

/**
 * Format messages for AG-UI protocol
 */
export function formatMessagesForAgent(messages: Message[]) {
  return messages.map((m) => ({
    role: m.role,
    content: m.content,
  }));
}

