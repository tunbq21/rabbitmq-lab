import React, { useMemo, useCallback } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Connection,
  addEdge,
  ReactFlowProvider,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { useRabbitStore } from '../../store/useRabbitStore';
import { PublisherNode } from './PublisherNode';
import { ExchangeNode } from './ExchangeNode';
import { QueueNode } from './QueueNode';
import { ConsumerNode } from './ConsumerNode';
import { MessageParticlesOverlay } from './MessageParticlesOverlay';

const nodeTypes = {
  publisher: PublisherNode,
  exchange: ExchangeNode,
  queue: QueueNode,
  consumer: ConsumerNode,
};

function CanvasInner() {
  const nodes = useRabbitStore((s) => s.nodes);
  const edges = useRabbitStore((s) => s.edges);
  const onNodesChange = useRabbitStore((s) => s.onNodesChange);
  const onEdgesChange = useRabbitStore((s) => s.onEdgesChange);
  const selectNode = useRabbitStore((s) => s.selectNode);
  const selectEdge = useRabbitStore((s) => s.selectEdge);
  const addBinding = useRabbitStore((s) => s.addBinding);
  const updateNodeData = useRabbitStore((s) => s.updateNodeData);

  const onConnect = useCallback(
    (connection: Connection) => {
      const sourceNode = nodes.find((n) => n.id === connection.source);
      const targetNode = nodes.find((n) => n.id === connection.target);

      if (!sourceNode || !targetNode) return;

      // Handle connection semantics:
      // Publisher -> Exchange
      if (sourceNode.type === 'publisher' && targetNode.type === 'exchange') {
        updateNodeData(sourceNode.id, { connectedExchangeId: targetNode.id });
        useRabbitStore.setState((state) => ({
          edges: addEdge(
            {
              ...connection,
              id: `e_${sourceNode.id}_${targetNode.id}`,
              animated: true,
              style: { stroke: '#818cf8', strokeWidth: 2 },
            },
            state.edges
          ),
        }));
      }
      // Exchange -> Queue or Exchange
      else if (sourceNode.type === 'exchange' && (targetNode.type === 'queue' || targetNode.type === 'exchange')) {
        addBinding({
          fromExchangeId: sourceNode.id,
          toQueueId: targetNode.type === 'queue' ? targetNode.id : null,
          toExchangeId: targetNode.type === 'exchange' ? targetNode.id : null,
          routingKey: (sourceNode.data as any).exchangeType === 'fanout' ? '' : 'order.*',
          headersMatch: 'all',
          headers: {},
        });
      }
      // Queue -> Consumer
      else if (sourceNode.type === 'queue' && targetNode.type === 'consumer') {
        updateNodeData(targetNode.id, { connectedQueueId: sourceNode.id });
        useRabbitStore.setState((state) => ({
          edges: addEdge(
            {
              ...connection,
              id: `e_${sourceNode.id}_${targetNode.id}`,
              animated: true,
              style: { stroke: '#10b981', strokeWidth: 2 },
            },
            state.edges
          ),
        }));
      }
    },
    [nodes, updateNodeData, addBinding]
  );

  return (
    <div className="w-full h-full relative bg-[#0F172A] overflow-hidden select-none">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={(_, node) => selectNode(node.id)}
        onEdgeClick={(_, edge) => selectEdge(edge.id)}
        onPaneClick={() => selectNode(null)}
        fitView
        colorMode="dark"
        proOptions={{ hideAttribution: true }}
        defaultEdgeOptions={{
          animated: true,
          style: { stroke: '#64748b', strokeWidth: 2 },
        }}
      >
        <Background color="#334155" gap={24} size={1} />
        <Controls className="!bg-slate-900 !border-slate-800 !text-slate-300" />
        <MiniMap
          nodeColor={(node) => {
            switch (node.type) {
              case 'publisher':
                return '#a855f7';
              case 'exchange':
                return '#eab308';
              case 'queue':
                return '#10b981';
              case 'consumer':
                return '#38bdf8';
              default:
                return '#64748b';
            }
          }}
          className="!bg-[#0B0F1A] !border-slate-800"
        />
        <MessageParticlesOverlay />
      </ReactFlow>

      {/* Floating Canvas Overlay - Active Binding Legend */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3 pointer-events-none z-20">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900/90 backdrop-blur border border-slate-700/80 rounded-full text-[10px] font-mono shadow-2xl text-slate-300">
          <span className="w-2 h-2 rounded-full bg-purple-500" />
          <span>Publisher</span>
          <span className="text-slate-500">→</span>
          <span className="w-2 h-2 rounded-full bg-yellow-500" />
          <span>Exchange</span>
          <span className="text-slate-500">→</span>
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>Queue</span>
          <span className="text-slate-500">→</span>
          <span className="w-2 h-2 rounded-full bg-sky-500" />
          <span>Consumer</span>
        </div>
      </div>
    </div>
  );
}

export const RabbitCanvas: React.FC = () => (
  <ReactFlowProvider>
    <CanvasInner />
  </ReactFlowProvider>
);
