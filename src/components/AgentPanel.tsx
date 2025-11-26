import { Plus } from 'lucide-react';
import { Agent } from '../types';
import { AgentCard } from './AgentCard';

interface AgentPanelProps {
  agents: Agent[];
  activeAgentIds: string[];
  onAddAgent: () => void;
  onDeleteAgent: (id: string) => void;
  onToggleAgent: (id: string) => void;
}

export const AgentPanel = ({
  agents,
  activeAgentIds,
  onAddAgent,
  onDeleteAgent,
  onToggleAgent,
}: AgentPanelProps) => {
  return (
    <div className="flex flex-col h-full bg-gray-900 rounded-lg overflow-hidden">
      <div className="p-4 border-b border-gray-700 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Agents</h2>
          <p className="text-sm text-gray-400">
            {agents.length} agent{agents.length !== 1 ? 's' : ''} • {activeAgentIds.length} active
          </p>
        </div>
        <button
          onClick={onAddAgent}
          className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
        >
          <Plus size={18} />
          Add Agent
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {agents.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <p className="text-center mb-4">No agents yet. Add your first agent to get started!</p>
            <button
              onClick={onAddAgent}
              className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg transition-colors flex items-center gap-2"
            >
              <Plus size={20} />
              Add First Agent
            </button>
          </div>
        ) : (
          agents.map((agent) => (
            <AgentCard
              key={agent.id}
              agent={agent}
              onDelete={onDeleteAgent}
              isActive={activeAgentIds.includes(agent.id)}
              onToggle={onToggleAgent}
            />
          ))
        )}
      </div>
    </div>
  );
};

