import React, { useState } from 'react';
import { useRabbitStore } from '../../store/useRabbitStore';
import { Activity, ListFilter, MessageSquare, ChevronUp, ChevronDown, CheckCircle, AlertOctagon, Clock, RefreshCw } from 'lucide-react';

export const BottomDrawer: React.FC = () => {
  const messages = useRabbitStore((s) => s.messages);
  const selectedMessageId = useRabbitStore((s) => s.selectedMessageId);
  const selectMessage = useRabbitStore((s) => s.selectMessage);
  const ackMessage = useRabbitStore((s) => s.ackMessage);
  const nackMessage = useRabbitStore((s) => s.nackMessage);
  const metrics = useRabbitStore((s) => s.metrics);

  const [activeTab, setActiveTab] = useState<'stream' | 'metrics'>('stream');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const selectedMsg = messages.find((m) => m.id === selectedMessageId) || messages[0];

  const filteredMessages = messages.filter((m) => {
    if (filterStatus === 'all') return true;
    return m.status === filterStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published':
        return <span className="bg-purple-500/20 text-purple-300 px-1.5 py-0.5 rounded border border-purple-500/30">PUBLISHED</span>;
      case 'in_routing':
        return <span className="bg-yellow-500/20 text-yellow-300 px-1.5 py-0.5 rounded border border-yellow-500/30">ROUTING</span>;
      case 'ready':
        return <span className="bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded border border-emerald-500/30">READY</span>;
      case 'unacked':
        return <span className="bg-yellow-500/20 text-yellow-400 px-1.5 py-0.5 rounded border border-yellow-500/30 animate-pulse">UNACKED</span>;
      case 'acknowledged':
        return <span className="bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/30">ACKNOWLEDGED</span>;
      case 'nacked':
      case 'rejected':
        return <span className="bg-rose-500/20 text-rose-400 px-1.5 py-0.5 rounded border border-rose-500/30">REJECTED</span>;
      case 'dead_lettered':
        return <span className="bg-rose-500/20 text-rose-400 px-1.5 py-0.5 rounded border border-rose-500/30 font-bold">DEAD LETTERED</span>;
      case 'expired':
        return <span className="bg-orange-500/20 text-orange-400 px-1.5 py-0.5 rounded border border-orange-500/30">EXPIRED</span>;
      default:
        return <span className="bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded">{status}</span>;
    }
  };

  return (
    <footer
      className={`border-t border-slate-800 bg-[#0B0F1A] z-20 flex flex-col shrink-0 transition-all select-none ${
        isCollapsed ? 'h-9' : 'h-48'
      }`}
    >
      {/* Drawer Control Bar */}
      <div className="h-9 bg-[#111827] px-4 border-b border-slate-800 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-tight shrink-0">
        <div className="flex items-center gap-6">
          <div className="flex gap-2">
            <button
              onClick={() => {
                setActiveTab('stream');
                setIsCollapsed(false);
              }}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded transition-colors ${
                activeTab === 'stream' && !isCollapsed ? 'bg-slate-800 text-orange-400 font-bold' : 'hover:text-white'
              }`}
            >
              <MessageSquare className="w-3 h-3" />
              Live Message Stream ({messages.length})
            </button>
            <button
              onClick={() => {
                setActiveTab('metrics');
                setIsCollapsed(false);
              }}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded transition-colors ${
                activeTab === 'metrics' && !isCollapsed ? 'bg-slate-800 text-orange-400 font-bold' : 'hover:text-white'
              }`}
            >
              <Activity className="w-3 h-3" />
              System Metrics Dashboard
            </button>
          </div>
        </div>

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-slate-500 hover:text-white flex items-center gap-1 text-[10px]"
        >
          {isCollapsed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          <span>{isCollapsed ? 'EXPAND' : 'COLLAPSE'}</span>
        </button>
      </div>

      {/* Drawer Body */}
      {!isCollapsed && (
        <div className="flex-1 flex overflow-hidden">
          {/* Selected Message Inspector (Left Panel) */}
          <div className="w-64 border-r border-slate-800 p-3 shrink-0 flex flex-col justify-between bg-slate-900/30 overflow-y-auto">
            <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Selected Message</h4>
            {selectedMsg ? (
              <div className="space-y-2 font-mono text-[10px]">
                <div className="p-2 bg-slate-800/60 rounded border border-slate-700/80">
                  <div className="flex justify-between text-slate-400 mb-1">
                    <span>ID:</span>
                    <span className="text-yellow-300 font-bold">{selectedMsg.id}</span>
                  </div>
                  <div className="flex justify-between text-slate-400 mb-1">
                    <span>Routing Key:</span>
                    <span className="text-purple-300">{selectedMsg.routingKey}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Status:</span>
                    {getStatusBadge(selectedMsg.status)}
                  </div>
                </div>

                <div className="p-2 bg-slate-800/60 rounded border border-slate-700/80 space-y-1">
                  <p className="text-[9px] text-slate-500 uppercase">Body Payload:</p>
                  <p className="text-slate-300 truncate font-mono text-[9px] bg-slate-950 p-1 rounded border border-slate-900">
                    {selectedMsg.body}
                  </p>
                </div>

                {selectedMsg.deathHistory.length > 0 && (
                  <div className="p-1.5 bg-rose-950/40 border border-rose-800/50 rounded text-rose-300 text-[9px]">
                    <p className="font-bold uppercase">Dead Letter History:</p>
                    {selectedMsg.deathHistory.map((dh, idx) => (
                      <p key={idx}>
                        • {dh.reason} in {dh.queue} → {dh.exchange}
                      </p>
                    ))}
                  </div>
                )}

                {selectedMsg.status === 'unacked' && (
                  <div className="flex gap-1.5 pt-1">
                    <button
                      onClick={() => ackMessage(selectedMsg.id)}
                      className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-1 rounded text-[10px]"
                    >
                      ACK
                    </button>
                    <button
                      onClick={() => nackMessage(selectedMsg.id, true)}
                      className="flex-1 bg-amber-600 hover:bg-amber-500 text-white font-bold py-1 rounded text-[10px]"
                    >
                      NACK (Requeue)
                    </button>
                    <button
                      onClick={() => nackMessage(selectedMsg.id, false)}
                      className="flex-1 bg-rose-600 hover:bg-rose-500 text-white font-bold py-1 rounded text-[10px]"
                    >
                      DLX
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-slate-500 text-[10px] italic py-4">No message selected.</p>
            )}
          </div>

          {/* Main Content (Message Table or Metrics Dashboard) */}
          <div className="flex-1 overflow-hidden p-3 flex flex-col">
            {activeTab === 'stream' ? (
              <div className="flex-1 flex flex-col overflow-hidden">
                {/* Table Filter Header */}
                <div className="flex items-center justify-between mb-2 text-[10px]">
                  <div className="flex items-center gap-2">
                    <ListFilter className="w-3.5 h-3.5 text-slate-500" />
                    <span className="text-slate-400 uppercase font-bold">Filter Status:</span>
                    {['all', 'ready', 'unacked', 'acknowledged', 'dead_lettered', 'expired'].map((st) => (
                      <button
                        key={st}
                        onClick={() => setFilterStatus(st)}
                        className={`px-2 py-0.5 rounded font-mono text-[9px] uppercase transition-colors ${
                          filterStatus === st
                            ? 'bg-orange-500 text-white font-bold'
                            : 'bg-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Table Body */}
                <div className="flex-1 overflow-y-auto">
                  <table className="w-full text-[10px] font-mono border-separate border-spacing-y-1">
                    <thead>
                      <tr className="text-slate-500 text-left uppercase text-[9px] border-b border-slate-800">
                        <th className="pb-1">Message ID</th>
                        <th className="pb-1">Routing Key</th>
                        <th className="pb-1">Location</th>
                        <th className="pb-1">Retries</th>
                        <th className="pb-1">Status</th>
                        <th className="pb-1">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredMessages.map((msg) => {
                        const isSelected = msg.id === selectedMessageId;
                        return (
                          <tr
                            key={msg.id}
                            onClick={() => selectMessage(msg.id)}
                            className={`cursor-pointer transition-colors ${
                              isSelected ? 'bg-orange-500/20 border border-orange-500' : 'bg-slate-800/30 hover:bg-slate-800/60'
                            }`}
                          >
                            <td className="p-1.5 font-bold text-yellow-300">{msg.id}</td>
                            <td className="p-1.5 text-purple-300">{msg.routingKey}</td>
                            <td className="p-1.5 text-slate-400">{msg.currentLocation.id}</td>
                            <td className="p-1.5 text-orange-400">{msg.retryCount}</td>
                            <td className="p-1.5">{getStatusBadge(msg.status)}</td>
                            <td className="p-1.5">
                              {msg.status === 'unacked' && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    ackMessage(msg.id);
                                  }}
                                  className="bg-emerald-600 hover:bg-emerald-500 text-white text-[9px] px-2 py-0.5 rounded font-bold"
                                >
                                  ACK
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              /* System Metrics Dashboard Tab */
              <div className="grid grid-cols-4 gap-4 p-2 text-slate-300 font-mono">
                <div className="p-3 bg-slate-900/80 border border-slate-800 rounded">
                  <p className="text-[9px] uppercase text-slate-500 font-bold">Publish Throughput</p>
                  <p className="text-xl font-bold text-purple-400 mt-1">{metrics.publishRate * 60} msg/min</p>
                </div>
                <div className="p-3 bg-slate-900/80 border border-slate-800 rounded">
                  <p className="text-[9px] uppercase text-slate-500 font-bold">Consume Throughput</p>
                  <p className="text-xl font-bold text-sky-400 mt-1">{metrics.consumeRate * 60} msg/min</p>
                </div>
                <div className="p-3 bg-slate-900/80 border border-slate-800 rounded">
                  <p className="text-[9px] uppercase text-slate-500 font-bold">Avg Consumer Latency</p>
                  <p className="text-xl font-bold text-emerald-400 mt-1">{metrics.avgProcessingTimeMs} ms</p>
                </div>
                <div className="p-3 bg-slate-900/80 border border-slate-800 rounded">
                  <p className="text-[9px] uppercase text-slate-500 font-bold">Queue Backlog</p>
                  <p className="text-xl font-bold text-orange-400 mt-1">{metrics.totalReady} msgs</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  );
};
