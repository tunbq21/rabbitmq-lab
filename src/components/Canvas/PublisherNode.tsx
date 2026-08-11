import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { PublisherData } from '../../types/rabbitmq';
import { useRabbitStore } from '../../store/useRabbitStore';
import { Send, Zap, Radio } from 'lucide-react';

export const PublisherNode: React.FC<NodeProps> = ({ id, data, selected }) => {
  const pub = data as PublisherData;
  const publishMessage = useRabbitStore((s) => s.publishMessage);
  const isSelected = selected;

  return (
    <div
      className={`w-48 bg-[#0F172A] border ${
        isSelected ? 'border-purple-400 ring-2 ring-purple-500/40' : 'border-purple-500/50 hover:border-purple-400'
      } rounded-lg shadow-xl p-3 text-slate-200 select-none transition-all`}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-mono font-bold text-purple-400 uppercase tracking-wider flex items-center gap-1">
          <Radio className="w-3 h-3 text-purple-400" />
          Publisher
        </span>
        <div className="flex items-center gap-1">
          {pub.autoPublishRate > 0 && (
            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
              {pub.autoPublishRate} msg/s
            </span>
          )}
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </div>
      </div>

      <p className="text-xs font-bold text-white truncate mb-1">{pub.label}</p>
      
      <div className="text-[10px] text-slate-400 font-mono space-y-0.5 mb-2 bg-slate-900/60 p-1.5 rounded border border-slate-800">
        <div className="flex justify-between">
          <span className="text-slate-500">Routing Key:</span>
          <span className="text-purple-300 font-bold truncate max-w-[90px]">{pub.routingKey || '(none)'}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Persistent:</span>
          <span className={pub.persistent ? 'text-emerald-400' : 'text-slate-500'}>{pub.persistent ? 'Yes' : 'No'}</span>
        </div>
      </div>

      <div className="flex gap-1.5">
        <button
          onClick={(e) => {
            e.stopPropagation();
            publishMessage(id);
          }}
          className="flex-1 bg-purple-600 hover:bg-purple-500 active:scale-95 text-white py-1 px-2 rounded text-[10px] font-bold flex items-center justify-center gap-1 transition-all"
        >
          <Send className="w-3 h-3" />
          Publish
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            // Publish burst of 3
            publishMessage(id);
            setTimeout(() => publishMessage(id), 120);
            setTimeout(() => publishMessage(id), 240);
          }}
          title="Publish 3 messages burst"
          className="bg-slate-800 hover:bg-slate-700 text-purple-300 border border-purple-500/30 p-1 rounded text-[10px] font-bold flex items-center justify-center transition-all"
        >
          <Zap className="w-3 h-3" />
        </button>
      </div>

      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 bg-purple-500 border-2 border-[#0F172A] !right-[-6px]"
      />
    </div>
  );
};
