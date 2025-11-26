import { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { Agent } from '../types';

interface AddAgentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (agent: Omit<Agent, 'id' | 'createdAt'>) => void;
}

export const AddAgentModal = ({ isOpen, onClose, onAdd }: AddAgentModalProps) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [url, setUrl] = useState('');
  const [capability, setCapability] = useState('');
  const [capabilities, setCapabilities] = useState<string[]>([]);
  const [status, setStatus] = useState<'online' | 'offline' | 'busy'>('online');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && description.trim() && url.trim()) {
      onAdd({
        name,
        description,
        url,
        capabilities,
        status,
      });
      // Reset form
      setName('');
      setDescription('');
      setUrl('');
      setCapability('');
      setCapabilities([]);
      setStatus('online');
      onClose();
    }
  };

  const addCapability = () => {
    if (capability.trim() && !capabilities.includes(capability.trim())) {
      setCapabilities([...capabilities, capability.trim()]);
      setCapability('');
    }
  };

  const removeCapability = (cap: string) => {
    setCapabilities(capabilities.filter(c => c !== cap));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-lg max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white">Add New Agent</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-300 mb-2 text-sm">Agent Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-700 text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Enter agent name"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-300 mb-2 text-sm">AG-UI Endpoint URL</label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full bg-gray-700 text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="https://your-agent-endpoint.com/agent"
              required
            />
            <p className="text-xs text-gray-400 mt-1">The AG-UI protocol endpoint for this agent</p>
          </div>

          <div className="mb-4">
            <label className="block text-gray-300 mb-2 text-sm">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-gray-700 text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
              rows={3}
              placeholder="Describe what this agent does"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-300 mb-2 text-sm">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as 'online' | 'offline' | 'busy')}
              className="w-full bg-gray-700 text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="online">Online</option>
              <option value="offline">Offline</option>
              <option value="busy">Busy</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-gray-300 mb-2 text-sm">Capabilities</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={capability}
                onChange={(e) => setCapability(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCapability())}
                className="flex-1 bg-gray-700 text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Add a capability"
              />
              <button
                type="button"
                onClick={addCapability}
                className="bg-primary-600 hover:bg-primary-700 text-white px-3 py-2 rounded transition-colors"
              >
                <Plus size={20} />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {capabilities.map((cap) => (
                <span
                  key={cap}
                  className="px-2 py-1 bg-gray-700 text-gray-300 text-sm rounded flex items-center gap-1"
                >
                  {cap}
                  <button
                    type="button"
                    onClick={() => removeCapability(cap)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 bg-primary-600 hover:bg-primary-700 text-white py-2 px-4 rounded transition-colors"
            >
              Add Agent
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

