export type ExchangeType = 'direct' | 'fanout' | 'topic' | 'headers';
export type QueueType = 'classic' | 'quorum' | 'lazy';

export type MessageStatus =
  | 'published'
  | 'in_routing'
  | 'ready'
  | 'unacked'
  | 'acknowledged'
  | 'nacked'
  | 'rejected'
  | 'dead_lettered'
  | 'expired';

export interface DeathRecord {
  reason: 'rejected' | 'expired' | 'maxlen';
  queue: string;
  exchange: string;
  routingKey: string;
  time: number;
}

export interface SimulationMessage {
  id: string;
  vhost: string;
  body: string;
  routingKey: string;
  headers: Record<string, string>;
  timestamp: number;
  status: MessageStatus;
  retryCount: number;
  ttl: number | null; // ms
  createdTime: number;
  expirationTime: number | null;
  persistent: boolean;
  priority?: number;
  currentLocation: {
    type: 'publisher' | 'exchange' | 'queue' | 'consumer';
    id: string;
  };
  animPath?: {
    fromNodeId: string;
    toNodeId: string;
    edgeId: string;
    progress: number; // 0..1
    speed: number; // increment per tick
  };
  deathHistory: DeathRecord[];
  targetQueueId?: string; // set during routing step
  processingConsumerId?: string;
}

export interface PublisherData {
  label: string;
  vhost: string;
  connectedExchangeId: string | null;
  routingKey: string;
  headers: Record<string, string>;
  payload: string;
  autoPublishRate: number; // msg/sec (0 = disabled)
  persistent: boolean;
}

export interface ExchangeData {
  label: string;
  vhost: string;
  exchangeType: ExchangeType;
  durable: boolean;
  autoDelete: boolean;
  alternateExchange: string | null;
  routedCount: number;
  unroutedCount: number;
}

export interface QueueData {
  label: string;
  vhost: string;
  queueType: QueueType;
  durable: boolean;
  autoDelete: boolean;
  maxLength: number | null;
  messageTtl: number | null; // ms
  deadLetterExchange: string | null;
  deadLetterRoutingKey: string | null;
  maxPriority: number | null;
  overflowBehavior: 'drop-head' | 'reject-publish';
  readyCount: number;
  unackedCount: number;
  totalReceived: number;
  totalAcknowledged: number;
  totalDeadLettered: number;
  totalExpired: number;
}

export interface ConsumerData {
  label: string;
  vhost: string;
  connectedQueueId: string | null;
  tag: string;
  prefetchCount: number;
  autoAck: boolean;
  speedMs: number;
  failureRate: number; // 0..100 %
  nackAction: 'requeue' | 'reject-dlx';
  status: 'active' | 'paused' | 'crashed';
  activeInFlightCount: number;
  totalConsumed: number;
  totalAcked: number;
  totalNacked: number;
}

export interface BindingData {
  id: string;
  vhost: string;
  fromExchangeId: string;
  toQueueId: string | null;
  toExchangeId: string | null;
  routingKey: string;
  headersMatch: 'all' | 'any';
  headers: Record<string, string>;
}

export interface SimulationLogEntry {
  id: string;
  timestamp: string;
  type: 'PUBL' | 'ROUTE' | 'ACK' | 'NACK' | 'REJECT' | 'EXPIRE' | 'DLQ' | 'CONN' | 'SYS';
  message: string;
  details?: string;
  vhost: string;
}

export interface SystemMetrics {
  publishRate: number;
  consumeRate: number;
  totalReady: number;
  totalUnacked: number;
  totalRetries: number;
  totalErrors: number;
  throughput: number;
  avgProcessingTimeMs: number;
  history: Array<{
    time: string;
    publishRate: number;
    consumeRate: number;
    queueDepth: number;
  }>;
}

export interface TutorialStep {
  id: number;
  title: string;
  concept: string;
  description: string;
  instructions: string;
  vhost: string;
  expectedGoal: string;
  topologyPresetKey: string;
}
