import React from 'react';
import { useRabbitStore } from '../../store/useRabbitStore';
import {
  PublisherData,
  ExchangeData,
  QueueData,
  ConsumerData,
  ExchangeType,
  QueueType,
} from '../../types/rabbitmq';
import { Sliders, Trash2, Zap, Send, ShieldAlert, Cpu, Inbox, Layers, Radio, Play, Pause, AlertTriangle } from 'lucide-react';

export const NodeInspector: React.FC = () => {
  const selectedNodeId = useRabbitStore((s) => s.selectedNodeId);
  const selectedEdgeId = useRabbitStore((s) => s.selectedEdgeId);
  const nodes = useRabbitStore((s) => s.nodes);
  const bindings = useRabbitStore((s) => s.bindings);
  const updateNodeData = useRabbitStore((s) => s.updateNodeData);
  const removeNode = useRabbitStore((s) => s.removeNode);
  const removeBinding = useRabbitStore((s) => s.removeBinding);
  const publishMessage = useRabbitStore((s) => s.publishMessage);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);
  const selectedBinding = bindings.find((b) => b.id === selectedEdgeId);

  if (selectedBinding) {
    const fromExch = nodes.find((n) => n.id === selectedBinding.fromExchangeId);
    const toDest = nodes.find((n) => n.id === selectedBinding.toQueueId || n.id === selectedBinding.toExchangeId);

    return (
      <div className="p-4 border-b border-slate-800 space-y-4 select-none">
        <div className="flex items-center justify-between">
          <h3 className="text-[11px] font-bold text-yellow-400 uppercase tracking-wider flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5" />
            Binding Inspector
          </h3>
          <button
            onClick={() => removeBinding(selectedBinding.id)}
            className="text-rose-400 hover:text-rose-300 p-1 rounded hover:bg-rose-950/50"
            title="Unbind / Remove Link"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-3 font-mono text-xs">
          <div>
            <p className="text-[10px] text-slate-500 uppercase">From Exchange</p>
            <p className="text-white font-bold">{fromExch?.data?.label || selectedBinding.fromExchangeId}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-500 uppercase">To Destination</p>
            <p className="text-emerald-400 font-bold">{toDest?.data?.label || 'Queue/Exchange'}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-500 uppercase mb-1">Routing Key Pattern</p>
            <input
              type="text"
              value={selectedBinding.routingKey}
              onChange={(e) => {
                const val = e.target.value;
                useRabbitStore.setState((state) => ({
                  bindings: state.bindings.map((b) => (b.id === selectedBinding.id ? { ...b, routingKey: val } : b)),
                  edges: state.edges.map((e) => (e.id === selectedBinding.id ? { ...e, label: val } : e)),
                }));
              }}
              className="w-full bg-slate-900 border border-slate-700 text-white text-xs px-2 py-1 rounded focus:outline-none focus:border-yellow-500 font-mono"
            />
          </div>
        </div>
      </div>
    );
  }

  if (!selectedNode) {
    return (
      <div className="p-6 text-center text-slate-500 text-xs italic select-none">
        Select a node or binding on the canvas to inspect & configure its RabbitMQ properties.
      </div>
    );
  }

  const { type, data } = selectedNode;

  return (
    <div className="p-4 border-b border-slate-800 space-y-4 select-none overflow-y-auto max-h-[480px]">
      <div className="flex items-center justify-between">
        <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <Sliders className="w-3.5 h-3.5" />
          Node Inspector
        </h3>
        <button
          onClick={() => removeNode(selectedNode.id)}
          className="text-rose-400 hover:text-rose-300 p-1 rounded hover:bg-rose-950/50"
          title="Delete Node"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Common Field: Name Label */}
      <div>
        <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Name / Label</label>
        <input
          type="text"
          value={data.label || ''}
          onChange={(e) => updateNodeData(selectedNode.id, { label: e.target.value })}
          className="w-full bg-slate-900 border border-slate-700 text-white text-xs px-2.5 py-1.5 rounded focus:outline-none focus:border-orange-500 font-mono"
        />
      </div>

      {/* Publisher Specific Fields */}
      {type === 'publisher' && (
        <div className="space-y-3 font-mono text-xs">
          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Connected Exchange</label>
            <select
              value={(data as PublisherData).connectedExchangeId || ''}
              onChange={(e) => updateNodeData(selectedNode.id, { connectedExchangeId: e.target.value || null })}
              className="w-full bg-slate-900 border border-slate-700 text-slate-200 text-xs px-2 py-1.5 rounded focus:outline-none focus:border-purple-500"
            >
              <option value="">Select Exchange...</option>
              {nodes
                .filter((n) => n.type === 'exchange')
                .map((ex) => (
                  <option key={ex.id} value={ex.id}>
                    {ex.data.label} ({(ex.data as ExchangeData).exchangeType})
                  </option>
                ))}
            </select>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Routing Key</label>
            <input
              type="text"
              value={(data as PublisherData).routingKey || ''}
              onChange={(e) => updateNodeData(selectedNode.id, { routingKey: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 text-purple-300 font-bold text-xs px-2.5 py-1.5 rounded focus:outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
              Auto Publish Rate ({data.autoPublishRate} msg/s)
            </label>
            <input
              type="range"
              min={0}
              max={10}
              step={1}
              value={(data as PublisherData).autoPublishRate || 0}
              onChange={(e) => updateNodeData(selectedNode.id, { autoPublishRate: Number(e.target.value) })}
              className="w-full accent-purple-500"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Payload JSON</label>
            <textarea
              rows={2}
              value={(data as PublisherData).payload || ''}
              onChange={(e) => updateNodeData(selectedNode.id, { payload: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 text-slate-300 text-[10px] p-2 rounded focus:outline-none focus:border-purple-500 font-mono"
            />
          </div>

          <button
            onClick={() => publishMessage(selectedNode.id)}
            className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-1.5 rounded text-xs flex items-center justify-center gap-2"
          >
            <Send className="w-3.5 h-3.5" />
            Publish Now
          </button>
        </div>
      )}

      {/* Exchange Specific Fields */}
      {type === 'exchange' && (
        <div className="space-y-3 font-mono text-xs">
          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Exchange Type</label>
            <select
              value={(data as ExchangeData).exchangeType}
              onChange={(e) => updateNodeData(selectedNode.id, { exchangeType: e.target.value as ExchangeType })}
              className="w-full bg-slate-900 border border-slate-700 text-yellow-300 font-bold text-xs px-2 py-1.5 rounded focus:outline-none focus:border-yellow-500"
            >
              <option value="direct">Direct (Exact Match)</option>
              <option value="fanout">Fanout (Broadcast)</option>
              <option value="topic">Topic (Wildcard * and #)</option>
              <option value="headers">Headers (Header Match)</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Alternate Exchange (AE)</label>
            <input
              type="text"
              placeholder="e.g. unrouted_exchange"
              value={(data as ExchangeData).alternateExchange || ''}
              onChange={(e) => updateNodeData(selectedNode.id, { alternateExchange: e.target.value || null })}
              className="w-full bg-slate-900 border border-slate-700 text-slate-300 text-xs px-2.5 py-1.5 rounded focus:outline-none focus:border-yellow-500"
            />
          </div>
        </div>
      )}

      {/* Queue Specific Fields */}
      {type === 'queue' && (
        <div className="space-y-3 font-mono text-xs">
          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Queue Type</label>
            <select
              value={(data as QueueData).queueType}
              onChange={(e) => updateNodeData(selectedNode.id, { queueType: e.target.value as QueueType })}
              className="w-full bg-slate-900 border border-slate-700 text-emerald-300 font-bold text-xs px-2 py-1.5 rounded focus:outline-none focus:border-emerald-500"
            >
              <option value="classic">Classic Queue</option>
              <option value="quorum">Quorum Queue (Replicated)</option>
              <option value="lazy">Lazy Queue (Disk Backed)</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Message TTL (ms)</label>
            <input
              type="number"
              placeholder="e.g. 15000"
              value={(data as QueueData).messageTtl || ''}
              onChange={(e) =>
                updateNodeData(selectedNode.id, { messageTtl: e.target.value ? Number(e.target.value) : null })
              }
              className="w-full bg-slate-900 border border-slate-700 text-slate-200 text-xs px-2.5 py-1.5 rounded focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
              Dead Letter Exchange (DLX)
            </label>
            <input
              type="text"
              placeholder="e.g. dlx_direct"
              value={(data as QueueData).deadLetterExchange || ''}
              onChange={(e) => updateNodeData(selectedNode.id, { deadLetterExchange: e.target.value || null })}
              className="w-full bg-slate-900 border border-slate-700 text-rose-300 text-xs px-2.5 py-1.5 rounded focus:outline-none focus:border-rose-500"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">DLX Routing Key</label>
            <input
              type="text"
              placeholder="e.g. dead_letter"
              value={(data as QueueData).deadLetterRoutingKey || ''}
              onChange={(e) => updateNodeData(selectedNode.id, { deadLetterRoutingKey: e.target.value || null })}
              className="w-full bg-slate-900 border border-slate-700 text-slate-300 text-xs px-2.5 py-1.5 rounded focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>
      )}

      {/* Consumer Specific Fields */}
      {type === 'consumer' && (
        <div className="space-y-3 font-mono text-xs">
          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
              Prefetch Count ({(data as ConsumerData).prefetchCount})
            </label>
            <input
              type="range"
              min={1}
              max={25}
              value={(data as ConsumerData).prefetchCount}
              onChange={(e) => updateNodeData(selectedNode.id, { prefetchCount: Number(e.target.value) })}
              className="w-full accent-sky-500"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
              Processing Speed ({(data as ConsumerData).speedMs}ms / msg)
            </label>
            <input
              type="range"
              min={100}
              max={2500}
              step={100}
              value={(data as ConsumerData).speedMs}
              onChange={(e) => updateNodeData(selectedNode.id, { speedMs: Number(e.target.value) })}
              className="w-full accent-sky-500"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
              Failure Rate ({(data as ConsumerData).failureRate}%)
            </label>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={(data as ConsumerData).failureRate}
              onChange={(e) => updateNodeData(selectedNode.id, { failureRate: Number(e.target.value) })}
              className="w-full accent-rose-500"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Nack Failure Action</label>
            <select
              value={(data as ConsumerData).nackAction}
              onChange={(e) => updateNodeData(selectedNode.id, { nackAction: e.target.value as 'requeue' | 'reject-dlx' })}
              className="w-full bg-slate-900 border border-slate-700 text-sky-300 font-bold text-xs px-2 py-1.5 rounded focus:outline-none focus:border-sky-500"
            >
              <option value="requeue">Requeue (Return to Queue)</option>
              <option value="reject-dlx">Reject / Forward to DLX</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
};
