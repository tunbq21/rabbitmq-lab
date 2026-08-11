import { BindingData, ExchangeType } from '../types/rabbitmq';

/**
 * Matches a routing key against a Topic Exchange binding pattern.
 * Pattern uses '.' as delimiter.
 * '*' matches exactly one word.
 * '#' matches zero or more words.
 */
export function matchTopicKey(pattern: string, key: string): boolean {
  if (pattern === '#' || pattern === key) {
    return true;
  }

  const pTokens = pattern.split('.').filter(Boolean);
  const kTokens = key.split('.').filter(Boolean);

  return matchTopicTokens(pTokens, 0, kTokens, 0);
}

function matchTopicTokens(
  pTokens: string[],
  pIdx: number,
  kTokens: string[],
  kIdx: number
): boolean {
  while (pIdx < pTokens.length && kIdx < kTokens.length) {
    const pToken = pTokens[pIdx];

    if (pToken === '#') {
      // '#' can match 0 or more tokens
      // Try matching '#' with 0 tokens, 1 token, 2 tokens...
      if (pIdx === pTokens.length - 1) {
        // '#' is at the end of pattern, matches rest of key tokens
        return true;
      }
      for (let skip = 0; kIdx + skip <= kTokens.length; skip++) {
        if (matchTopicTokens(pTokens, pIdx + 1, kTokens, kIdx + skip)) {
          return true;
        }
      }
      return false;
    } else if (pToken === '*' || pToken === kTokens[kIdx]) {
      pIdx++;
      kIdx++;
    } else {
      return false;
    }
  }

  // Handle trailing '#' in pattern
  while (pIdx < pTokens.length && pTokens[pIdx] === '#') {
    pIdx++;
  }

  return pIdx === pTokens.length && kIdx === kTokens.length;
}

/**
 * Matches message headers against binding headers with x-match 'all' or 'any'.
 */
export function matchHeaders(
  bindingHeaders: Record<string, string>,
  messageHeaders: Record<string, string>,
  headersMatch: 'all' | 'any' = 'all'
): boolean {
  const keys = Object.keys(bindingHeaders).filter((k) => !k.startsWith('x-'));
  if (keys.length === 0) return true;

  if (headersMatch === 'all') {
    return keys.every((k) => messageHeaders[k] === bindingHeaders[k]);
  } else {
    return keys.some((k) => messageHeaders[k] === bindingHeaders[k]);
  }
}

/**
 * Evaluates whether a message should be routed to a specific binding based on Exchange Type.
 */
export function isBindingMatch(
  exchangeType: ExchangeType,
  binding: BindingData,
  routingKey: string,
  messageHeaders: Record<string, string>
): boolean {
  switch (exchangeType) {
    case 'direct':
      return binding.routingKey === routingKey;

    case 'fanout':
      return true; // Broadcasts to all bound queues

    case 'topic':
      return matchTopicKey(binding.routingKey, routingKey);

    case 'headers':
      return matchHeaders(binding.headers, messageHeaders, binding.headersMatch);

    default:
      return false;
  }
}
