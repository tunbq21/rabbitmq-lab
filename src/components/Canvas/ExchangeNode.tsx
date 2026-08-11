import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { ExchangeData } from '../../types/rabbitmq';
import { Layers } from 'lucide-react';

export const ExchangeNode: React.FC<NodeProps> = ({ data, selected }) => {
  const exch = data as ExchangeData;
  const isSelected = selected;

  const getTypeBadgeClass = (type: string) => {
    switch (type) {
      case 'direct':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/40';
      case 'fanout':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
      case 'topic':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40';
      case 'headers':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      default:
        return 'bg-slate-700 text-slate-300';
    }
  };

  return (
    <div
      className={`w-48 bg-[#0F172A] border ${
        isSelected ? 'border-yellow-400 ring-2 ring-yellow-500/40' : 'border-yellow-500/50 hover:border-yellow-400'
      } rounded-lg shadow-xl p-3 text-slate-200 select-none transition-all`}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 bg-yellow-500 border-2 border-[#0F172A] !left-[-6px]"
      />

      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-mono font-bold text-yellow-400 uppercase tracking-wider flex items-center gap-1">
          <Layers className="w-3 h-3 text-yellow-400" />
          Exchange
        </span>
        <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded border uppercase ${getTypeBadgeClass(exch.exchangeType)}`}>
          {exch.exchangeType}
        </span>
      </div>

      <p className="text-xs font-bold text-white uppercase tracking-tight truncate mb-1">{exch.label}</p>

      <div className="text-[10px] text-slate-400 font-mono space-y-0.5 bg-slate-900/60 p-1.5 rounded border border-slate-800">
        <div className="flex justify-between">
          <span className="text-slate-500">Routed:</span>
          <span className="text-emerald-400 font-bold">{exch.routedCount || 0}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Unrouted:</span>
          <span className={exch.unroutedCount > 0 ? 'text-rose-400 font-bold' : 'text-slate-500'}>
            {exch.unroutedCount || 0}
          </span>
        </div>
        {exch.alternateExchange && (
          <div className="flex justify-between border-t border-slate-800 pt-1 mt-1">
            <span className="text-slate-500">AE:</span>
            <span className="text-orange-300 truncate max-w-[80px]">{exch.alternateExchange}</span>
          </div>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 bg-yellow-500 border-2 border-[#0F172A] !right-[-6px]"
      />
    </div>
  );
};
