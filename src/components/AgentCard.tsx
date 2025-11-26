import { Agent } from '../types';
import { Trash2, Link2 } from 'lucide-react';

interface AgentCardProps {
  agent: Agent;
  onDelete: (id: string) => void;
  isConnected: boolean;
  onConnect: (agent: Agent) => void;
}

export const AgentCard = ({ agent, onDelete, isConnected, onConnect }: AgentCardProps) => {
  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-gray-500',
    busy: 'bg-yellow-500',
  };

  return (
    <div className={`bg-gray-800 rounded-lg p-4 border-2 transition-all ${
      isConnected ? 'border-primary-500 shadow-lg shadow-primary-500/20' : 'border-gray-700'
    }`}>
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2 flex-1">
          <div className={`w-2 h-2 rounded-full ${statusColors[agent.status]}`} />
          <h3 className="text-lg font-semibold text-white">{agent.name}</h3>
          {isConnected && (
            <span className="px-2 py-0.5 bg-primary-600 text-white text-xs rounded">
              Connected
            </span>
          )}
        </div>
        <button
          onClick={() => onDelete(agent.id)}
          className="text-red-400 hover:text-red-300 transition-colors"
          title="Delete agent"
        >
          <Trash2 size={18} />
        </button>
      </div>
      
      <p className="text-gray-400 text-sm mb-2">{agent.description}</p>
      
      <div className="mb-3">
        <p className="text-xs text-gray-500 mb-1">Endpoint:</p>
        <code className="text-xs bg-gray-900 text-gray-300 px-2 py-1 rounded block truncate">
          {agent.url}
        </code>
      </div>
      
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
        onClick={() => onConnect(agent)}
        disabled={isConnected}
        className={`w-full py-2 px-4 rounded transition-colors flex items-center justify-center gap-2 ${
          isConnected
            ? 'bg-gray-600 cursor-not-allowed text-gray-400'
            : 'bg-primary-600 hover:bg-primary-700 text-white'
        }`}
      >
        <Link2 size={16} />
        {isConnected ? 'Connected' : 'Connect to Agent'}
      </button>
    </div>
  );
};

