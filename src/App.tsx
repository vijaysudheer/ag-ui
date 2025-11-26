import { useState } from 'react';
import { Agent, Message } from './types';
import { AgentPanel } from './components/AgentPanel';
import { ChatInterface } from './components/ChatInterface';
import { AddAgentModal } from './components/AddAgentModal';

function App() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [activeAgentIds, setActiveAgentIds] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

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
    setActiveAgentIds(activeAgentIds.filter((agentId) => agentId !== id));
  };

  const handleToggleAgent = (id: string) => {
    if (activeAgentIds.includes(id)) {
      setActiveAgentIds(activeAgentIds.filter((agentId) => agentId !== id));
    } else {
      setActiveAgentIds([...activeAgentIds, id]);
    }
  };

  const handleSendMessage = (content: string) => {
    // Add user message
    const userMessage: Message = {
      id: crypto.randomUUID(),
      agentId: null,
      agentName: 'You',
      content,
      timestamp: new Date(),
      type: 'user',
    };
    
    setMessages((prev) => [...prev, userMessage]);

    // Simulate agent responses
    const activeAgents = agents.filter((agent) => activeAgentIds.includes(agent.id));
    
    activeAgents.forEach((agent, index) => {
      setTimeout(() => {
        const agentMessage: Message = {
          id: crypto.randomUUID(),
          agentId: agent.id,
          agentName: agent.name,
          content: generateAgentResponse(agent, content),
          timestamp: new Date(),
          type: 'agent',
        };
        setMessages((prev) => [...prev, agentMessage]);
      }, 1000 * (index + 1)); // Stagger responses
    });
  };

  const generateAgentResponse = (agent: Agent, userMessage: string): string => {
    // Simple response generation - in a real app, this would call an actual AI service
    const responses = [
      `As ${agent.name}, I can help with that. My capabilities include ${agent.capabilities.join(', ')}.`,
      `Based on your message "${userMessage}", I'm analyzing it with my ${agent.capabilities[0]} capability.`,
      `I'm ${agent.name}, and I'm processing your request. ${agent.description}`,
      `Thanks for reaching out! As an agent with ${agent.capabilities.length} capabilities, I can assist you.`,
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const activeAgents = agents.filter((agent) => activeAgentIds.includes(agent.id));

  return (
    <div className="w-full h-full bg-gray-950 p-4">
      <div className="max-w-7xl mx-auto h-full flex flex-col">
        {/* Header */}
        <header className="mb-4">
          <h1 className="text-3xl font-bold text-white mb-2">A2A Agent Chat</h1>
          <p className="text-gray-400">
            Manage and communicate with your agent-to-agent system
          </p>
        </header>

        {/* Main Content */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-4 min-h-0">
          {/* Agent Panel */}
          <div className="lg:col-span-1 h-full min-h-[400px] lg:min-h-0">
            <AgentPanel
              agents={agents}
              activeAgentIds={activeAgentIds}
              onAddAgent={() => setIsModalOpen(true)}
              onDeleteAgent={handleDeleteAgent}
              onToggleAgent={handleToggleAgent}
            />
          </div>

          {/* Chat Interface */}
          <div className="lg:col-span-2 h-full min-h-[400px] lg:min-h-0">
            <ChatInterface
              messages={messages}
              activeAgents={activeAgents}
              onSendMessage={handleSendMessage}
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

