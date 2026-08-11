import React from 'react';
import { useRabbitStore } from '../../store/useRabbitStore';
import { useReactFlow } from '@xyflow/react';

export const MessageParticlesOverlay: React.FC = () => {
  const messages = useRabbitStore((s) => s.messages);
  const selectedMessageId = useRabbitStore((s) => s.selectedMessageId);
  const selectMessage = useRabbitStore((s) => s.selectMessage);
  const { getNode } = useReactFlow();

  const animatingMessages = messages.filter((m) => m.animPath);

  if (animatingMessages.length === 0) return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-30">
      {animatingMessages.map((msg) => {
        if (!msg.animPath) return null;

        const fromNode = getNode(msg.animPath.fromNodeId);
        const toNode = getNode(msg.animPath.toNodeId);

        if (!fromNode || !toNode) return null;

        // Interpolate position from node centers/handles
        const fromX = fromNode.position.x + 180;
        const fromY = fromNode.position.y + 40;
        const toX = toNode.position.x + 10;
        const toY = toNode.position.y + 40;

        const currentX = fromX + (toX - fromX) * msg.animPath.progress;
        const currentY = fromY + (toY - fromY) * msg.animPath.progress;

        const isSelected = msg.id === selectedMessageId;

        return (
          <div
            key={msg.id}
            onClick={(e) => {
              e.stopPropagation();
              selectMessage(msg.id);
            }}
            style={{
              transform: `translate(${currentX}px, ${currentY}px)`,
            }}
            className={`pointer-events-auto absolute cursor-pointer -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 flex items-center gap-1 px-2 py-1 rounded-full text-[9px] font-mono font-bold border shadow-[0_0_15px_rgba(234,179,8,0.4)] ${
              isSelected
                ? 'bg-orange-500 text-white border-white ring-2 ring-orange-400'
                : 'bg-slate-900/90 text-yellow-300 border-yellow-500/80 backdrop-blur'
            }`}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-ping" />
            <span>{msg.id}</span>
            <span className="text-slate-400 font-normal">[{msg.routingKey}]</span>
          </div>
        );
      })}
    </div>
  );
};
