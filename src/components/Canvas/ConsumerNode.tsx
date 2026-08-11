import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { ConsumerData } from '../../types/rabbitmq';
import { useRabbitStore } from '../../store/useRabbitStore';
import { Cpu, AlertTriangle, Play, Pause, RefreshCw } from 'lucide-react';

export const ConsumerNode: React.FC<NodeProps> = ({ id, data, selected }) => {
  const cons = data as ConsumerData;
  const updateNodeData = useRabbitStore((s) => s.updateNodeData);
  const isSelected = selected;

  const toggleStatus = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (cons.status === 'active') {
      updateNodeData(id, { status: 'paused' });
    } else {
      updateNodeData(id, { status: 'active' });
    }
  };

  const simulateCrash = (e: React.MouseEvent) => {
    e.stopPropagation();
    updateNodeData(id, { status: 'crashed' });
    setTimeout(() => {
      // Auto recover after 4 seconds
      updateNodeData(id, { status: 'active' });
    }, 4000);
  };

  const getStatusBadge = () => {
    if (cons.status === 'active') {
      return (
        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          ACTIVE
        </span>
      );
    }
    if (cons.status === 'paused') {
      return (
        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
          PAUSED
        </span>
      );
    }
    return (
      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 animate-pulse">
        CRASHED
      </span>
    );
  };

  return (
    <div
      className={`w-48 bg-[#0F172A] border ${
        isSelected ? 'border-sky-400 ring-2 ring-sky-500/40' : 'border-sky-500/50 hover:border-sky-400'
      } rounded-lg shadow-xl p-3 text-slate-200 select-none transition-all`}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 bg-sky-500 border-2 border-[#0F172A] !left-[-6px]"
      />

      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-mono font-bold text-sky-400 uppercase tracking-wider flex items-center gap-1">
          <Cpu className="w-3 h-3 text-sky-400" />
          Consumer
        </span>
        {getStatusBadge()}
      </div>

      <p className="text-xs font-bold text-white truncate mb-1">{cons.label}</p>

      <div className="text-[10px] text-slate-400 font-mono space-y-0.5 mb-2 bg-slate-900/60 p-1.5 rounded border border-slate-800">
        <div className="flex justify-between">
          <span className="text-slate-500">Prefetch:</span>
          <span className="text-sky-300 font-bold">
            {cons.activeInFlightCount} / {cons.prefetchCount}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Processing:</span>
          <span className="text-slate-300">{cons.speedMs}ms</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Ack Mode:</span>
          <span className={cons.autoAck ? 'text-amber-400' : 'text-emerald-400'}>
            {cons.autoAck ? 'Auto-Ack' : 'Manual Ack'}
          </span>
        </div>
        {cons.failureRate > 0 && (
          <div className="flex justify-between text-rose-400 font-bold border-t border-slate-800 pt-0.5">
            <span>Failure Rate:</span>
            <span>{cons.failureRate}%</span>
          </div>
        )}
      </div>

      <div className="flex gap-1.5">
        <button
          onClick={toggleStatus}
          className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sky-300 py-1 px-2 rounded text-[10px] font-bold flex items-center justify-center gap-1 transition-all"
        >
          {cons.status === 'active' ? <Pause className="w-3 h-3 text-amber-400" /> : <Play className="w-3 h-3 text-emerald-400" />}
          {cons.status === 'active' ? 'Pause' : 'Resume'}
        </button>
        <button
          onClick={simulateCrash}
          title="Simulate Consumer Crash"
          className="bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 border border-rose-800/50 p-1 rounded text-[10px] font-bold flex items-center justify-center transition-all"
        >
          <AlertTriangle className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
