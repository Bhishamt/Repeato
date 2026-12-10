
// Circuit breaker
export interface CircuitBreakerConfig {
  failureThreshold: number;
  successThreshold: number;
  timeoutMs: number;
}
export enum CircuitState { CLOSED = 'closed', OPEN = 'open', HALF_OPEN = 'half_open' }
