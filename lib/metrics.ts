
// Metrics types
export interface MetricData {
  name: string;
  value: number;
  unit: string;
  tags: Record<string, string>;
  timestamp: string;
}
