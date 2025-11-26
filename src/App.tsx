import { useState } from 'react';
import { Agent, Message, AgentConnection } from './types';
import { AgentPanel } from './components/AgentPanel';
import { ChatInterface } from './components/ChatInterface';
import { AddAgentModal } from './components/AddAgentModal';

function App() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [connection, setConnection] = useState<AgentConnection | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleAddAgent = (agentData: Omit<Agent, 'id' | 'createdAt'>) => {
    const newAgent: Agent = {
      ...agentData,
      id: crypto.randomUUID(),
      createdAt: new Date(),
    };
    setAgents([...agents, newAgent]);
  };

  const handleDeleteAgent = (id: string) => {
    setAgents(agents.filter((agent) => agent.id !== id));
    // Disconnect if deleting the connected agent
    if (connection?.agentId === id) {
      setConnection(null);
      setMessages([]);
    }
  };

  const handleConnectAgent = (agent: Agent) => {
    // Create a new thread for this connection
    const threadId = crypto.randomUUID();
    
    setConnection({
      agentId: agent.id,
      threadId,
      url: agent.url,
    });
    
    // Clear previous messages when connecting to a new agent
    setMessages([]);
  };

  const handleSendMessage = async (content: string) => {
    if (!connection) return;

    // Add user message
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setIsProcessing(true);

    try {
      // Call AG-UI protocol endpoint
      await sendToAgent(content);
    } catch (error) {
      console.error('Error communicating with agent:', error);
      
      // Add error message
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: `Error: ${error instanceof Error ? error.message : 'Failed to communicate with agent'}`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsProcessing(false);
    }
  };

  const sendToAgent = async (content: string) => {
    if (!connection) return;

    const connectedAgent = agents.find((a) => a.id === connection.agentId);
    if (!connectedAgent) return;

    // In a real implementation, this would use the AG-UI protocol
    // For now, simulate the agent response
    const response = await simulateAgentResponse(connectedAgent, content);
    
    const agentMessage: Message = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: response,
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, agentMessage]);
  };

  // Simulate agent response - in production, this would call the actual AG-UI endpoint
  const simulateAgentResponse = async (agent: Agent, userMessage: string): Promise<string> => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return `Hello! I'm ${agent.name}. I received your message: "${userMessage}"\n\n${agent.description}\n\nI can help with: ${agent.capabilities.join(', ')}.\n\nNote: In production, I would be connected to the AG-UI endpoint at ${agent.url} and could orchestrate multiple sub-agents to handle your request.`;
  };

  const connectedAgent = connection 
    ? agents.find((a) => a.id === connection.agentId) || null
    : null;

  return (
    <div className="w-full h-full bg-gray-950 p-4">
      <div className="max-w-7xl mx-auto h-full flex flex-col">
        {/* Header */}
        <header className="mb-4">
          <h1 className="text-3xl font-bold text-white mb-2">A2A Agent Chat</h1>
          <p className="text-gray-400">
            Connect to an agent endpoint - the agent handles multi-agent orchestration
          </p>
        </header>

        {/* Main Content */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-4 min-h-0">
          {/* Agent Panel */}
          <div className="lg:col-span-1 h-full min-h-[400px] lg:min-h-0">
            <AgentPanel
              agents={agents}
              connectedAgentId={connection?.agentId || null}
              onAddAgent={() => setIsModalOpen(true)}
              onDeleteAgent={handleDeleteAgent}
              onConnectAgent={handleConnectAgent}
            />
          </div>

          {/* Chat Interface */}
          <div className="lg:col-span-2 h-full min-h-[400px] lg:min-h-0">
            <ChatInterface
              messages={messages}
              connectedAgent={connectedAgent}
              onSendMessage={handleSendMessage}
              isProcessing={isProcessing}
            />
          </div>
        </div>
      </div>

      {/* Add Agent Modal */}
      <AddAgentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddAgent}
      />
    </div>
  );
}

export default App;
