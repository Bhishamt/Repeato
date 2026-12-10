
// Health check types
export interface HealthCheckResult {
  status: 'healthy' | 'degraded' | 'unhealthy';
  checks: Record<string, { status: string; latencyMs?: number; message?: string }>;
  timestamp: string;
}
