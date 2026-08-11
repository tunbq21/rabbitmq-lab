import React, { useState } from 'react';
import { useRabbitStore } from '../store/useRabbitStore';
import { Radio, Layers, Inbox, Cpu, Plus, Server, Lightbulb, Link2 } from 'lucide-react';

export const SidebarNodeLibrary: React.FC = () => {
  const addNode = useRabbitStore((s) => s.addNode);
  const vhost = useRabbitStore((s) => s.vhost);
  const setVHost = useRabbitStore((s) => s.setVHost);
  const availableVHosts = useRabbitStore((s) => s.availableVHosts);
  const addVHost = useRabbitStore((s) => s.addVHost);

  const [newVHostName, setNewVHostName] = useState('');
  const [showAddVHost, setShowAddVHost] = useState(false);

  const handleCreateVHost = (e: React.FormEvent) => {
    e.preventDefault();
    if (newVHostName.trim()) {
      addVHost(newVHostName.trim());
      setNewVHostName('');
      setShowAddVHost(false);
    }
  };

  return (
    <aside className="w-52 border-r border-slate-800 bg-[#0B0F1A] p-4 flex flex-col gap-6 shrink-0 select-none overflow-y-auto">
      {/* Node Library Section */}
      <div>
        <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">
          Architecture Palette
        </h3>
        <div className="space-y-2">
          <button
            onClick={() => addNode('publisher')}
            className="w-full group flex items-center justify-between p-2 rounded bg-slate-900/60 border border-slate-800 hover:border-purple-500/60 hover:bg-slate-800/80 transition-all text-left"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded bg-purple-500/20 border border-purple-500 flex items-center justify-center text-purple-400">
                <Radio className="w-3.5 h-3.5" />
              </div>
              <span className="text-xs font-medium text-slate-200 group-hover:text-purple-300">Publisher</span>
            </div>
            <Plus className="w-3.5 h-3.5 text-slate-600 group-hover:text-purple-400" />
          </button>

          <button
            onClick={() => addNode('exchange')}
            className="w-full group flex items-center justify-between p-2 rounded bg-slate-900/60 border border-slate-800 hover:border-yellow-500/60 hover:bg-slate-800/80 transition-all text-left"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded bg-yellow-500/20 border border-yellow-500 flex items-center justify-center text-yellow-400">
                <Layers className="w-3.5 h-3.5" />
              </div>
              <span className="text-xs font-medium text-slate-200 group-hover:text-yellow-300">Exchange</span>
            </div>
            <Plus className="w-3.5 h-3.5 text-slate-600 group-hover:text-yellow-400" />
          </button>

          <button
            onClick={() => addNode('queue')}
            className="w-full group flex items-center justify-between p-2 rounded bg-slate-900/60 border border-slate-800 hover:border-emerald-500/60 hover:bg-slate-800/80 transition-all text-left"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-emerald-400">
                <Inbox className="w-3.5 h-3.5" />
              </div>
              <span className="text-xs font-medium text-slate-200 group-hover:text-emerald-300">Queue</span>
            </div>
            <Plus className="w-3.5 h-3.5 text-slate-600 group-hover:text-emerald-400" />
          </button>

          <button
            onClick={() => addNode('consumer')}
            className="w-full group flex items-center justify-between p-2 rounded bg-slate-900/60 border border-slate-800 hover:border-sky-500/60 hover:bg-slate-800/80 transition-all text-left"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded bg-sky-500/20 border border-sky-500 flex items-center justify-center text-sky-400">
                <Cpu className="w-3.5 h-3.5" />
              </div>
              <span className="text-xs font-medium text-slate-200 group-hover:text-sky-300">Consumer</span>
            </div>
            <Plus className="w-3.5 h-3.5 text-slate-600 group-hover:text-sky-400" />
          </button>
        </div>
      </div>

      {/* Virtual Hosts Section */}
      <div className="flex-1">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
            <Server className="w-3 h-3 text-slate-500" />
            Virtual Hosts
          </h3>
          <button
            onClick={() => setShowAddVHost(!showAddVHost)}
            className="text-slate-400 hover:text-white"
            title="Create Virtual Host"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {showAddVHost && (
          <form onSubmit={handleCreateVHost} className="mb-3 space-y-1">
            <input
              type="text"
              placeholder="/vhost-name"
              value={newVHostName}
              onChange={(e) => setNewVHostName(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 text-xs px-2 py-1 rounded text-slate-200 focus:outline-none focus:border-orange-500"
            />
            <button
              type="submit"
              className="w-full bg-orange-600 hover:bg-orange-500 text-white text-[10px] font-bold py-1 rounded"
            >
              Add vHost
            </button>
          </form>
        )}

        <div className="space-y-1">
          {availableVHosts.map((vh) => {
            const isActive = vh === vhost;
            return (
              <button
                key={vh}
                onClick={() => setVHost(vh)}
                className={`w-full text-left text-xs p-2 rounded font-mono transition-colors flex items-center justify-between ${
                  isActive
                    ? 'bg-orange-500/10 border-l-2 border-orange-500 text-orange-200 font-bold'
                    : 'hover:bg-slate-800/50 text-slate-400'
                }`}
              >
                <span className="truncate">{vh}</span>
                {isActive && <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pro Tip Box */}
      <div className="p-3 bg-indigo-950/30 border border-indigo-500/30 rounded-lg">
        <div className="flex items-center gap-1.5 mb-1 text-indigo-400">
          <Lightbulb className="w-3.5 h-3.5" />
          <p className="text-[10px] font-bold uppercase tracking-wider">Pro Tip</p>
        </div>
        <p className="text-[10px] leading-relaxed text-indigo-200/70 italic">
          Connect Exchange to Queue by dragging edge handles. Topic patterns like <code className="text-yellow-300 font-mono">order.*</code> match 1 word, while <code className="text-yellow-300 font-mono">order.#</code> matches any depth.
        </p>
      </div>
    </aside>
  );
};
