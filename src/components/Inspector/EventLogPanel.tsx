import React from 'react';
import { useRabbitStore } from '../../store/useRabbitStore';
import { Terminal, Trash2 } from 'lucide-react';

export const EventLogPanel: React.FC = () => {
  const logs = useRabbitStore((s) => s.logs);
  const clearLogs = useRabbitStore((s) => s.clearLogs);

  const getBadgeClass = (type: string) => {
    switch (type) {
      case 'PUBL':
        return 'text-purple-400 font-bold';
      case 'ROUTE':
        return 'text-yellow-400 font-bold';
      case 'ACK':
        return 'text-emerald-400 font-bold';
      case 'NACK':
        return 'text-amber-400 font-bold';
      case 'REJECT':
      case 'DLQ':
        return 'text-rose-400 font-bold';
      case 'EXPIRE':
        return 'text-orange-400 font-bold';
      default:
        return 'text-sky-400 font-bold';
    }
  };

  return (
    <div className="flex-1 p-4 flex flex-col overflow-hidden select-none">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
          <Terminal className="w-3.5 h-3.5 text-slate-500" />
          Simulation Event Log
        </h3>
        <button
          onClick={clearLogs}
          className="text-slate-500 hover:text-slate-300 transition-colors p-1"
          title="Clear Event Log"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 font-mono text-[10px] pr-1">
        {logs.length === 0 ? (
          <p className="text-slate-600 italic py-4 text-center">No simulation events logged yet.</p>
        ) : (
          logs.map((log) => (
            <div
              key={log.id}
              className="p-1.5 rounded bg-slate-900/60 border border-slate-800/80 flex flex-col gap-0.5"
            >
              <div className="flex items-center gap-2">
                <span className="text-slate-600 text-[9px]">[{log.timestamp}]</span>
                <span className={getBadgeClass(log.type)}>{log.type}</span>
              </div>
              <p className="text-slate-300 leading-tight">{log.message}</p>
              {log.details && <p className="text-slate-500 text-[9px] truncate">{log.details}</p>}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
