import { create } from 'zustand';
import { Node, Edge, applyNodeChanges, applyEdgeChanges, NodeChange, EdgeChange } from '@xyflow/react';
import {
  SimulationMessage,
  BindingData,
  SimulationLogEntry,
  SystemMetrics,
  PublisherData,
  ExchangeData,
  QueueData,
  ConsumerData,
  ExchangeType,
} from '../types/rabbitmq';
import { TOPOLOGY_PRESETS } from '../utils/presets';
import { isBindingMatch } from '../utils/routing';

interface RabbitState {
  // Global controls
  vhost: string;
  availableVHosts: string[];
  isRunning: boolean;
  simSpeed: number; // 0.5..4
  networkInterrupted: boolean;

  // React Flow state
  nodes: Node<any>[];
  edges: Edge[];
  bindings: BindingData[];

  // In-flight messages & logs
  messages: SimulationMessage[];
  logs: SimulationLogEntry[];
  metrics: SystemMetrics;

  // Inspection
  selectedNodeId: string | null;
  selectedEdgeId: string | null;
  selectedMessageId: string | null;

  // Tutorial
  tutorialActive: boolean;
  tutorialStepIndex: number;

  // Actions
  setVHost: (vhost: string) => void;
  addVHost: (name: string) => void;
  setIsRunning: (running: boolean) => void;
  setSimSpeed: (speed: number) => void;
  setNetworkInterrupted: (interrupted: boolean) => void;

  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  
  selectNode: (id: string | null) => void;
  selectEdge: (id: string | null) => void;
  selectMessage: (id: string | null) => void;

  addNode: (type: 'publisher' | 'exchange' | 'queue' | 'consumer', position?: { x: number; y: number }) => void;
  updateNodeData: (id: string, data: Partial<any>) => void;
  removeNode: (id: string) => void;

  addBinding: (binding: Omit<BindingData, 'id' | 'vhost'>) => void;
  removeBinding: (id: string) => void;

  publishMessage: (
    publisherId: string,
    customKey?: string,
    customBody?: string,
    customHeaders?: Record<string, string>
  ) => void;

  tickSimulation: (deltaMs: number) => void;

  ackMessage: (messageId: string) => void;
  nackMessage: (messageId: string, requeue: boolean) => void;
  
  loadPreset: (presetId: string) => void;
  resetSimulation: () => void;
  clearLogs: () => void;

  setTutorialActive: (active: boolean) => void;
  setTutorialStep: (index: number) => void;
}

const DEFAULT_PRESET = TOPOLOGY_PRESETS[0];

export const useRabbitStore = create<RabbitState>((set, get) => ({
  vhost: DEFAULT_PRESET.vhost,
  availableVHosts: ['/production', '/staging', '/dev-sandbox'],
  isRunning: true,
  simSpeed: 1.0,
  networkInterrupted: false,

  nodes: DEFAULT_PRESET.nodes,
  edges: DEFAULT_PRESET.edges,
  bindings: DEFAULT_PRESET.bindings,

  messages: [],
  logs: [
    {
      id: 'init_log',
      timestamp: new Date().toLocaleTimeString(),
      type: 'SYS',
      message: 'RabbitLab Simulator initialized with E-Commerce Orders topology.',
      vhost: '/production',
    },
  ],

  metrics: {
    publishRate: 0,
    consumeRate: 0,
    totalReady: 0,
    totalUnacked: 0,
    totalRetries: 0,
    totalErrors: 0,
    throughput: 0,
    avgProcessingTimeMs: 450,
    history: [],
  },

  selectedNodeId: 'pub_order_svc',
  selectedEdgeId: null,
  selectedMessageId: null,

  tutorialActive: false,
  tutorialStepIndex: 0,

  setVHost: (vhost) => set({ vhost }),
  addVHost: (name) => {
    const formatted = name.startsWith('/') ? name : `/${name}`;
    set((state) => ({
      availableVHosts: [...new Set([...state.availableVHosts, formatted])],
      vhost: formatted,
    }));
  },
  setIsRunning: (running) => set({ isRunning: running }),
  setSimSpeed: (speed) => set({ simSpeed: speed }),
  setNetworkInterrupted: (interrupted) => set({ networkInterrupted: interrupted }),

  onNodesChange: (changes) =>
    set((state) => ({
      nodes: applyNodeChanges(changes, state.nodes),
    })),

  onEdgesChange: (changes) =>
    set((state) => ({
      edges: applyEdgeChanges(changes, state.edges),
    })),

  selectNode: (id) => set({ selectedNodeId: id, selectedEdgeId: null, selectedMessageId: null }),
  selectEdge: (id) => set({ selectedEdgeId: id, selectedNodeId: null, selectedMessageId: null }),
  selectMessage: (id) => set({ selectedMessageId: id }),

  addNode: (type, position) => {
    const state = get();
    const count = state.nodes.filter((n) => n.type === type).length + 1;
    const id = `${type}_${Date.now()}`;
    const pos = position || { x: 250 + Math.random() * 100, y: 150 + Math.random() * 100 };

    let defaultData: any = { label: `${type.toUpperCase()}_${count}`, vhost: state.vhost };

    if (type === 'publisher') {
      defaultData = {
        ...defaultData,
        connectedExchangeId: null,
        routingKey: 'app.event',
        headers: {},
        payload: '{"event": "user_action", "status": "ok"}',
        autoPublishRate: 0,
        persistent: true,
      };
    } else if (type === 'exchange') {
      defaultData = {
        ...defaultData,
        exchangeType: 'direct' as ExchangeType,
        durable: true,
        autoDelete: false,
        alternateExchange: null,
        routedCount: 0,
        unroutedCount: 0,
      };
    } else if (type === 'queue') {
      defaultData = {
        ...defaultData,
        queueType: 'classic',
        durable: true,
        autoDelete: false,
        maxLength: 100,
        messageTtl: 30000,
        deadLetterExchange: null,
        deadLetterRoutingKey: null,
        maxPriority: null,
        overflowBehavior: 'drop-head',
        readyCount: 0,
        unackedCount: 0,
        totalReceived: 0,
        totalAcknowledged: 0,
        totalDeadLettered: 0,
        totalExpired: 0,
      };
    } else if (type === 'consumer') {
      defaultData = {
        ...defaultData,
        connectedQueueId: null,
        tag: `cons-${Date.now().toString().slice(-4)}`,
        prefetchCount: 5,
        autoAck: false,
        speedMs: 800,
        failureRate: 0,
        nackAction: 'requeue',
        status: 'active',
        activeInFlightCount: 0,
        totalConsumed: 0,
        totalAcked: 0,
        totalNacked: 0,
      };
    }

    const newNode: Node<any> = {
      id,
      type,
      position: pos,
      data: defaultData,
    };

    set({
      nodes: [...state.nodes, newNode],
      selectedNodeId: id,
    });
  },

  updateNodeData: (id, data) => {
    set((state) => ({
      nodes: state.nodes.map((node) =>
        node.id === id ? { ...node, data: { ...node.data, ...data } } : node
      ),
    }));
  },

  removeNode: (id) => {
    set((state) => ({
      nodes: state.nodes.filter((n) => n.id !== id),
      edges: state.edges.filter((e) => e.source !== id && e.target !== id),
      bindings: state.bindings.filter((b) => b.fromExchangeId !== id && b.toQueueId !== id && b.toExchangeId !== id),
      selectedNodeId: state.selectedNodeId === id ? null : state.selectedNodeId,
    }));
  },

  addBinding: (bindingData) => {
    const id = `b_${Date.now()}`;
    const newBinding: BindingData = {
      ...bindingData,
      id,
      vhost: get().vhost,
    };

    const targetNodeId = bindingData.toQueueId || bindingData.toExchangeId || '';

    const newEdge: Edge = {
      id,
      source: bindingData.fromExchangeId,
      target: targetNodeId,
      label: bindingData.routingKey || (bindingData.headersMatch === 'all' ? 'headers: all' : 'headers: any'),
      animated: true,
      style: { stroke: '#eab308', strokeWidth: 2 },
    };

    set((state) => ({
      bindings: [...state.bindings, newBinding],
      edges: [...state.edges, newEdge],
    }));
  },

  removeBinding: (id) => {
    set((state) => ({
      bindings: state.bindings.filter((b) => b.id !== id),
      edges: state.edges.filter((e) => e.id !== id),
    }));
  },

  publishMessage: (publisherId, customKey, customBody, customHeaders) => {
    const state = get();
    const pubNode = state.nodes.find((n) => n.id === publisherId);
    if (!pubNode) return;

    const pubData = pubNode.data as unknown as PublisherData;
    const exchangeId = pubData.connectedExchangeId;
    if (!exchangeId) {
      set((s) => ({
        logs: [
          {
            id: `log_${Date.now()}`,
            timestamp: new Date().toLocaleTimeString(),
            type: 'SYS',
            message: `Publisher ${pubData.label} is not connected to any exchange.`,
            vhost: s.vhost,
          },
          ...s.logs.slice(0, 99),
        ],
      }));
      return;
    }

    const exchNode = state.nodes.find((n) => n.id === exchangeId);
    if (!exchNode) return;

    const key = customKey !== undefined ? customKey : pubData.routingKey;
    const body = customBody !== undefined ? customBody : pubData.payload;
    const headers = customHeaders || pubData.headers || {};

    const msgId = `msg_${Math.floor(1000 + Math.random() * 9000)}`;
    const now = Date.now();

    const edge = state.edges.find((e) => e.source === publisherId && e.target === exchangeId);

    const newMsg: SimulationMessage = {
      id: msgId,
      vhost: state.vhost,
      body,
      routingKey: key,
      headers,
      timestamp: now,
      status: 'published',
      retryCount: 0,
      ttl: null,
      createdTime: now,
      expirationTime: null,
      persistent: pubData.persistent ?? true,
      currentLocation: { type: 'publisher', id: publisherId },
      deathHistory: [],
      animPath: edge
        ? {
            fromNodeId: publisherId,
            toNodeId: exchangeId,
            edgeId: edge.id,
            progress: 0,
            speed: 0.15,
          }
        : undefined,
    };

    set((s) => ({
      messages: [newMsg, ...s.messages.slice(0, 199)],
      logs: [
        {
          id: `log_${Date.now()}`,
          timestamp: new Date().toLocaleTimeString(),
          type: 'PUBL',
          message: `Published ${msgId} [rk="${key}"] -> ${(exchNode.data as any).label}`,
          details: body,
          vhost: s.vhost,
        },
        ...s.logs.slice(0, 99),
      ],
    }));
  },

  tickSimulation: (deltaMs) => {
    const state = get();
    if (!state.isRunning) return;

    const adjustedDelta = deltaMs * state.simSpeed;
    const now = Date.now();

    let updatedMessages = [...state.messages];
    let updatedNodes = [...state.nodes];
    let newLogs: SimulationLogEntry[] = [];

    // 1. Check auto-publishers
    updatedNodes.forEach((node) => {
      if (node.type === 'publisher') {
        const pub = node.data as unknown as PublisherData;
        if (pub.autoPublishRate > 0 && pub.connectedExchangeId) {
          const probability = (pub.autoPublishRate * adjustedDelta) / 1000;
          if (Math.random() < probability) {
            state.publishMessage(node.id);
          }
        }
      }
    });

    // 2. Animate message particles along edges
    updatedMessages = updatedMessages.map((msg) => {
      if (!msg.animPath) return msg;

      const newProgress = msg.animPath.progress + msg.animPath.speed * (adjustedDelta / 100);
      if (newProgress < 1.0) {
        return {
          ...msg,
          animPath: { ...msg.animPath, progress: newProgress },
        };
      }

      const targetNodeId = msg.animPath.toNodeId;
      const targetNode = updatedNodes.find((n) => n.id === targetNodeId);

      if (!targetNode) {
        return { ...msg, animPath: undefined };
      }

      if (targetNode.type === 'exchange') {
        const exch = targetNode.data as unknown as ExchangeData;
        const matchingBindings = state.bindings.filter(
          (b) => b.fromExchangeId === targetNodeId && isBindingMatch(exch.exchangeType, b, msg.routingKey, msg.headers)
        );

        if (matchingBindings.length === 0) {
          if (exch.alternateExchange) {
            const altExchNode = updatedNodes.find((n) => (n.data as any).label === exch.alternateExchange);
            if (altExchNode) {
              const altEdge = state.edges.find((e) => e.source === targetNodeId && e.target === altExchNode.id);
              newLogs.push({
                id: `log_${Date.now()}_${Math.random()}`,
                timestamp: new Date().toLocaleTimeString(),
                type: 'ROUTE',
                message: `Unrouted msg ${msg.id} forwarded to Alternate Exchange "${exch.alternateExchange}"`,
                vhost: state.vhost,
              });
              return {
                ...msg,
                currentLocation: { type: 'exchange', id: altExchNode.id },
                animPath: altEdge
                  ? {
                      fromNodeId: targetNodeId,
                      toNodeId: altExchNode.id,
                      edgeId: altEdge.id,
                      progress: 0,
                      speed: 0.1,
                    }
                  : undefined,
              };
            }
          }

          exch.unroutedCount += 1;
          newLogs.push({
            id: `log_${Date.now()}_${Math.random()}`,
            timestamp: new Date().toLocaleTimeString(),
            type: 'ROUTE',
            message: `Unrouted msg ${msg.id} dropped by Exchange "${exch.label}" (no binding match)`,
            vhost: state.vhost,
          });
          return {
            ...msg,
            status: 'rejected',
            animPath: undefined,
          };
        }

        exch.routedCount += 1;
        
        const primaryBinding = matchingBindings[0];
        const destQueueId = primaryBinding.toQueueId;

        if (destQueueId) {
          const edge = state.edges.find((e) => e.source === targetNodeId && e.target === destQueueId);
          newLogs.push({
            id: `log_${Date.now()}_${Math.random()}`,
            timestamp: new Date().toLocaleTimeString(),
            type: 'ROUTE',
            message: `Routed ${msg.id} via [${exch.exchangeType}] -> Queue "${destQueueId}"`,
            vhost: state.vhost,
          });

          return {
            ...msg,
            status: 'in_routing',
            currentLocation: { type: 'exchange', id: targetNodeId },
            targetQueueId: destQueueId,
            animPath: edge
              ? {
                  fromNodeId: targetNodeId,
                  toNodeId: destQueueId,
                  edgeId: edge.id,
                  progress: 0,
                  speed: 0.12,
                }
              : undefined,
          };
        }
      } else if (targetNode.type === 'queue') {
        const queue = targetNode.data as unknown as QueueData;
        const expTime = queue.messageTtl ? now + queue.messageTtl : null;

        queue.readyCount += 1;
        queue.totalReceived += 1;

        newLogs.push({
          id: `log_${Date.now()}_${Math.random()}`,
          timestamp: new Date().toLocaleTimeString(),
          type: 'SYS',
          message: `Message ${msg.id} stored in Queue "${queue.label}" (Ready: ${queue.readyCount})`,
          vhost: state.vhost,
        });

        return {
          ...msg,
          status: 'ready',
          ttl: queue.messageTtl,
          expirationTime: expTime,
          currentLocation: { type: 'queue', id: targetNodeId },
          animPath: undefined,
        };
      } else if (targetNode.type === 'consumer') {
        return {
          ...msg,
          currentLocation: { type: 'consumer', id: targetNodeId },
          animPath: undefined,
        };
      }

      return { ...msg, animPath: undefined };
    });

    // 3. Queue maintenance
    updatedNodes.forEach((node) => {
      if (node.type === 'queue') {
        const queue = node.data as unknown as QueueData;

        const readyMsgs = updatedMessages.filter(
          (m) => m.status === 'ready' && m.currentLocation.id === node.id
        );

        readyMsgs.forEach((msg) => {
          if (msg.expirationTime && now > msg.expirationTime) {
            queue.readyCount = Math.max(0, queue.readyCount - 1);
            queue.totalExpired += 1;

            if (queue.deadLetterExchange) {
              queue.totalDeadLettered += 1;
              const dlxNode = updatedNodes.find((n) => (n.data as any).label === queue.deadLetterExchange);

              newLogs.push({
                id: `log_${Date.now()}_${Math.random()}`,
                timestamp: new Date().toLocaleTimeString(),
                type: 'EXPIRE',
                message: `Msg ${msg.id} EXPIRED in queue "${queue.label}" -> DLX "${queue.deadLetterExchange}"`,
                vhost: state.vhost,
              });

              msg.status = 'dead_lettered';
              msg.deathHistory.push({
                reason: 'expired',
                queue: queue.label,
                exchange: queue.deadLetterExchange,
                routingKey: queue.deadLetterRoutingKey || msg.routingKey,
                time: now,
              });

              if (dlxNode) {
                const dlxEdge = state.edges.find((e) => e.source === node.id && e.target === dlxNode.id);
                msg.routingKey = queue.deadLetterRoutingKey || msg.routingKey;
                msg.animPath = dlxEdge
                  ? {
                      fromNodeId: node.id,
                      toNodeId: dlxNode.id,
                      edgeId: dlxEdge.id,
                      progress: 0,
                      speed: 0.1,
                    }
                  : undefined;
              }
            } else {
              msg.status = 'expired';
              newLogs.push({
                id: `log_${Date.now()}_${Math.random()}`,
                timestamp: new Date().toLocaleTimeString(),
                type: 'EXPIRE',
                message: `Msg ${msg.id} EXPIRED in queue "${queue.label}" (No DLX configured)`,
                vhost: state.vhost,
              });
            }
          }
        });
      }
    });

    // 4. Consumer Polling & Processing
    if (!state.networkInterrupted) {
      updatedNodes.forEach((consNode) => {
        if (consNode.type === 'consumer') {
          const cons = consNode.data as unknown as ConsumerData;
          if (cons.status !== 'active' || !cons.connectedQueueId) return;

          const queueNode = updatedNodes.find((n) => n.id === cons.connectedQueueId);
          if (!queueNode) return;
          const queue = queueNode.data as unknown as QueueData;

          if (cons.activeInFlightCount < cons.prefetchCount) {
            const nextMsg = updatedMessages.find(
              (m) => m.status === 'ready' && m.currentLocation.id === cons.connectedQueueId
            );

            if (nextMsg) {
              queue.readyCount = Math.max(0, queue.readyCount - 1);
              queue.unackedCount += 1;
              cons.activeInFlightCount += 1;

              nextMsg.status = 'unacked';
              nextMsg.processingConsumerId = consNode.id;

              const edge = state.edges.find((e) => e.source === cons.connectedQueueId && e.target === consNode.id);
              nextMsg.animPath = edge
                ? {
                    fromNodeId: cons.connectedQueueId,
                    toNodeId: consNode.id,
                    edgeId: edge.id,
                    progress: 0,
                    speed: Math.max(0.05, 100 / cons.speedMs),
                  }
                : undefined;

              newLogs.push({
                id: `log_${Date.now()}_${Math.random()}`,
                timestamp: new Date().toLocaleTimeString(),
                type: 'CONN',
                message: `Consumer "${cons.label}" pulled ${nextMsg.id} from "${queue.label}" (Prefetch ${cons.activeInFlightCount}/${cons.prefetchCount})`,
                vhost: state.vhost,
              });

              setTimeout(() => {
                const currentStore = useRabbitStore.getState();
                const freshMsg = currentStore.messages.find((m) => m.id === nextMsg.id);
                if (!freshMsg || freshMsg.status !== 'unacked') return;

                const willFail = Math.random() * 100 < cons.failureRate;

                if (!willFail || cons.autoAck) {
                  currentStore.ackMessage(nextMsg.id);
                } else {
                  currentStore.nackMessage(nextMsg.id, cons.nackAction === 'requeue');
                }
              }, cons.speedMs / (useRabbitStore.getState().simSpeed || 1));
            }
          }
        }
      });
    }

    const totalReady = updatedNodes
      .filter((n) => n.type === 'queue')
      .reduce((sum, n) => sum + (n.data as unknown as QueueData).readyCount, 0);

    const totalUnacked = updatedNodes
      .filter((n) => n.type === 'queue')
      .reduce((sum, n) => sum + (n.data as unknown as QueueData).unackedCount, 0);

    set((s) => ({
      messages: updatedMessages,
      nodes: updatedNodes,
      logs: newLogs.length > 0 ? [...newLogs, ...s.logs].slice(0, 100) : s.logs,
      metrics: {
        ...s.metrics,
        totalReady,
        totalUnacked,
        publishRate: Math.floor(1 + Math.random() * 3),
        consumeRate: Math.floor(1 + Math.random() * 3),
      },
    }));
  },

  ackMessage: (messageId) => {
    const state = get();
    let logsToAdd: SimulationLogEntry[] = [];

    const updatedNodes = state.nodes.map((node) => {
      if (node.type === 'consumer') {
        const cons = node.data as unknown as ConsumerData;
        const msg = state.messages.find((m) => m.id === messageId);
        if (msg && msg.processingConsumerId === node.id) {
          cons.activeInFlightCount = Math.max(0, cons.activeInFlightCount - 1);
          cons.totalConsumed += 1;
          cons.totalAcked += 1;
        }
      } else if (node.type === 'queue') {
        const queue = node.data as unknown as QueueData;
        const msg = state.messages.find((m) => m.id === messageId);
        if (msg && msg.currentLocation.id === node.id) {
          queue.unackedCount = Math.max(0, queue.unackedCount - 1);
          queue.totalAcknowledged += 1;
        }
      }
      return node;
    });

    const updatedMessages = state.messages.map((m) =>
      m.id === messageId ? { ...m, status: 'acknowledged' as const, animPath: undefined } : m
    );

    logsToAdd.push({
      id: `log_${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      type: 'ACK',
      message: `ACK received for message ${messageId}`,
      vhost: state.vhost,
    });

    set((s) => ({
      nodes: updatedNodes,
      messages: updatedMessages,
      logs: [...logsToAdd, ...s.logs].slice(0, 100),
    }));
  },

  nackMessage: (messageId, requeue) => {
    const state = get();
    const msg = state.messages.find((m) => m.id === messageId);
    if (!msg) return;

    let logsToAdd: SimulationLogEntry[] = [];
    const now = Date.now();

    const updatedNodes = state.nodes.map((node) => {
      if (node.type === 'consumer') {
        const cons = node.data as unknown as ConsumerData;
        if (msg.processingConsumerId === node.id) {
          cons.activeInFlightCount = Math.max(0, cons.activeInFlightCount - 1);
          cons.totalConsumed += 1;
          cons.totalNacked += 1;
        }
      } else if (node.type === 'queue') {
        const queue = node.data as unknown as QueueData;
        if (msg.currentLocation.id === node.id) {
          queue.unackedCount = Math.max(0, queue.unackedCount - 1);
          if (requeue) {
            queue.readyCount += 1;
          } else {
            queue.totalDeadLettered += 1;
          }
        }
      }
      return node;
    });

    let updatedMsg = { ...msg, retryCount: msg.retryCount + 1 };

    if (requeue) {
      updatedMsg.status = 'ready';
      updatedMsg.animPath = undefined;
      logsToAdd.push({
        id: `log_${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        type: 'NACK',
        message: `NACK for ${messageId} (requeue=true) -> returned to Ready status`,
        vhost: state.vhost,
      });
    } else {
      const queueNode = state.nodes.find((n) => n.id === msg.currentLocation.id);
      const queue = queueNode?.data as unknown as QueueData;

      if (queue?.deadLetterExchange) {
        const dlxNode = state.nodes.find((n) => (n.data as any).label === queue.deadLetterExchange);
        updatedMsg.status = 'dead_lettered';
        updatedMsg.deathHistory.push({
          reason: 'rejected',
          queue: queue.label,
          exchange: queue.deadLetterExchange,
          routingKey: queue.deadLetterRoutingKey || msg.routingKey,
          time: now,
        });

        if (dlxNode) {
          const dlxEdge = state.edges.find((e) => e.source === queueNode.id && e.target === dlxNode.id);
          updatedMsg.routingKey = queue.deadLetterRoutingKey || msg.routingKey;
          updatedMsg.animPath = dlxEdge
            ? {
                fromNodeId: queueNode.id,
                toNodeId: dlxNode.id,
                edgeId: dlxEdge.id,
                progress: 0,
                speed: 0.1,
              }
            : undefined;
        }

        logsToAdd.push({
          id: `log_${Date.now()}`,
          timestamp: new Date().toLocaleTimeString(),
          type: 'DLQ',
          message: `NACK for ${messageId} (requeue=false) -> DLX "${queue.deadLetterExchange}"`,
          vhost: state.vhost,
        });
      } else {
        updatedMsg.status = 'rejected';
        logsToAdd.push({
          id: `log_${Date.now()}`,
          timestamp: new Date().toLocaleTimeString(),
          type: 'REJECT',
          message: `NACK for ${messageId} (requeue=false) -> REJECTED & DROPPED`,
          vhost: state.vhost,
        });
      }
    }

    set((s) => ({
      nodes: updatedNodes,
      messages: s.messages.map((m) => (m.id === messageId ? updatedMsg : m)),
      logs: [...logsToAdd, ...s.logs].slice(0, 100),
    }));
  },

  loadPreset: (presetId) => {
    const preset = TOPOLOGY_PRESETS.find((p) => p.id === presetId) || TOPOLOGY_PRESETS[0];
    set({
      vhost: preset.vhost,
      nodes: preset.nodes,
      edges: preset.edges,
      bindings: preset.bindings,
      messages: [],
      selectedNodeId: preset.nodes[0]?.id || null,
      selectedEdgeId: null,
      selectedMessageId: null,
      logs: [
        {
          id: `log_${Date.now()}`,
          timestamp: new Date().toLocaleTimeString(),
          type: 'SYS',
          message: `Loaded topology preset: "${preset.name}"`,
          vhost: preset.vhost,
        },
      ],
    });
  },

  resetSimulation: () => {
    const currentPreset = TOPOLOGY_PRESETS[0];
    set({
      nodes: currentPreset.nodes,
      edges: currentPreset.edges,
      bindings: currentPreset.bindings,
      messages: [],
      logs: [
        {
          id: `log_${Date.now()}`,
          timestamp: new Date().toLocaleTimeString(),
          type: 'SYS',
          message: 'Simulation reset to default state.',
          vhost: get().vhost,
        },
      ],
      selectedNodeId: null,
      selectedEdgeId: null,
      selectedMessageId: null,
    });
  },

  clearLogs: () => set({ logs: [] }),

  setTutorialActive: (active) => set({ tutorialActive: active }),
  setTutorialStep: (index) => set({ tutorialStepIndex: index }),
}));
