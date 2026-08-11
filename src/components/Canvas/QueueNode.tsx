import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { QueueData } from '../../types/rabbitmq';
import { Inbox, AlertCircle, Clock } from 'lucide-react';

export const QueueNode: React.FC<NodeProps> = ({ data, selected }) => {
  const queue = data as QueueData;
  const isSelected = selected;

  const totalInQueue = (queue.readyCount || 0) + (queue.unackedCount || 0);
  const maxCap = queue.maxLength || 100;
  const fillPercent = Math.min(100, Math.round((totalInQueue / maxCap) * 100));

  return (
    <div
      className={`w-52 bg-[#0F172A] border ${
        isSelected ? 'border-emerald-400 ring-2 ring-emerald-500/40' : 'border-emerald-500/50 hover:border-emerald-400'
      } rounded-lg shadow-xl p-3 text-slate-200 select-none transition-all`}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 bg-emerald-500 border-2 border-[#0F172A] !left-[-6px]"
      />

      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1">
          <Inbox className="w-3 h-3 text-emerald-400" />
          Queue
        </span>
        <span className="text-[10px] font-mono text-emerald-300 font-bold">
          {queue.readyCount || 0} Ready
        </span>
      </div>

      <p className="text-xs font-bold text-white truncate mb-1.5">{queue.label}</p>

      {/* Message Capacity Bar */}
      <div className="mb-2">
        <div className="flex justify-between text-[9px] font-mono text-slate-400 mb-1">
          <span>Depth: {totalInQueue} / {queue.maxLength ? queue.maxLength : '∞'}</span>
          <span>{fillPercent}%</span>
        </div>
        <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800 flex">
          <div
            className="bg-emerald-500 h-full transition-all duration-300"
            style={{ width: `${Math.min(100, (queue.readyCount / maxCap) * 100)}%` }}
            title={`${queue.readyCount} Ready`}
          />
          <div
            className="bg-yellow-500 h-full transition-all duration-300"
            style={{ width: `${Math.min(100, (queue.unackedCount / maxCap) * 100)}%` }}
            title={`${queue.unackedCount} Unacked`}
          />
        </div>
      </div>

      <div className="text-[10px] text-slate-400 font-mono space-y-1 bg-slate-900/60 p-1.5 rounded border border-slate-800">
        <div className="flex justify-between">
          <span className="text-slate-500">Unacked:</span>
          <span className={queue.unackedCount > 0 ? 'text-yellow-400 font-bold' : 'text-slate-400'}>
            {queue.unackedCount || 0}
          </span>
        </div>

        {queue.messageTtl && (
          <div className="flex justify-between items-center text-[9px]">
            <span className="text-slate-500 flex items-center gap-1">
              <Clock className="w-2.5 h-2.5 text-amber-400" /> TTL:
            </span>
            <span className="text-amber-300 font-bold">{queue.messageTtl}ms</span>
          </div>
        )}

        {queue.deadLetterExchange && (
          <div className="flex justify-between items-center text-[9px] border-t border-slate-800 pt-1">
            <span className="text-slate-500 flex items-center gap-1">
              <AlertCircle className="w-2.5 h-2.5 text-rose-400" /> DLX:
            </span>
            <span className="text-rose-300 font-bold truncate max-w-[80px]">{queue.deadLetterExchange}</span>
          </div>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 bg-emerald-500 border-2 border-[#0F172A] !right-[-6px]"
      />
    </div>
  );
};
