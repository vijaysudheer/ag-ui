import { Agent } from '../types';
import { Trash2, Circle } from 'lucide-react';

interface AgentCardProps {
  agent: Agent;
  onDelete: (id: string) => void;
  isActive: boolean;
  onToggle: (id: string) => void;
}

export const AgentCard = ({ agent, onDelete, isActive, onToggle }: AgentCardProps) => {
  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-gray-500',
    busy: 'bg-yellow-500',
  };

  return (
    <div className={`bg-gray-800 rounded-lg p-4 border-2 transition-all ${
      isActive ? 'border-primary-500' : 'border-gray-700'
    }`}>
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${statusColors[agent.status]}`} />
          <h3 className="text-lg font-semibold text-white">{agent.name}</h3>
        </div>
        <button
          onClick={() => onDelete(agent.id)}
          className="text-red-400 hover:text-red-300 transition-colors"
          title="Delete agent"
        >
          <Trash2 size={18} />
        </button>
      </div>
      
      <p className="text-gray-400 text-sm mb-3">{agent.description}</p>
      
      <div className="mb-3">
        <div className="flex flex-wrap gap-1">
          {agent.capabilities.map((cap, idx) => (
            <span
              key={idx}
              className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded"
            >
              {cap}
            </span>
          ))}
        </div>
      </div>
      
      <button
        onClick={() => onToggle(agent.id)}
        className={`w-full py-2 px-4 rounded transition-colors ${
          isActive
            ? 'bg-red-600 hover:bg-red-700 text-white'
            : 'bg-primary-600 hover:bg-primary-700 text-white'
        }`}
      >
        {isActive ? 'Deactivate' : 'Activate'}
      </button>
    </div>
  );
};

