// ══════════════════════════════════════════════════════════
//  SentinelX™ — Core Type Definitions
// ══════════════════════════════════════════════════════════

export interface TelemetryData {
  CO: number;
  NO2: number;
  VOC: number;
  ETH: number;
  aqiScore: number;
  heartRate: number;
  spO2: number;
  accelMagnitude: number;
  alertActive: boolean;
  alertGas: string;
  triggerReason: string;
  candidateReason: string;
  eventLabelRaw: string;
  eventPhase: string;
  timestamp: string;
  epochTime: number;
  deviceMillis: number;
}

export interface DeviceInfo {
  status: 'online' | 'offline';
  ip: string;
  firmware: string;
  uptime: number;
  freeHeap: number;
  wifiSSID: string;
  wifiRSSI: number;
  lastSeen: string;
}

export interface AlertEvent {
  active: boolean;
  gasType: string;
  value: number;
  timestamp: string;
  epochTime: number;
  id?: string;
  acknowledged?: boolean;
  acknowledgedBy?: string;
  acknowledgedAt?: string;
  severity?: AlertSeverity;
  notes?: string;
}

export interface HistoryEntry extends TelemetryData {
  status: string;
  logNumber: number;
}

export interface DebugData {
  raw_spO2: number;
  c_ekf: number;
  d_cross: number;
  l_penalty: number;
  c_final: number;
  t_load: number;
  health_spo2: number;
  aps: number;
  raw_aps: number;
  threshold_used: number;
  eventLabelRaw: string;
  eventPhase: string;
  timestamp: string;
  epochTime: number;
  deviceMillis: number;
}

export interface Thresholds {
  CO: number;
  NO2: number;
  VOC: number;
  ETH: number;
}

export interface ThresholdChangeLog {
  changedBy: string;
  changedAt: string;
  previous: Thresholds;
  updated: Thresholds;
}

export type AlertSeverity = 'critical' | 'high' | 'medium' | 'low' | 'normal';

export type UserRole = 'admin' | 'supervisor' | 'viewer' | 'demo';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  createdAt: string;
  lastLogin: string;
  organization?: string;
}

export interface TimeRange {
  label: string;
  value: string;
  minutes: number;
}

export const TIME_RANGES: TimeRange[] = [
  { label: '1 Min', value: '1m', minutes: 1 },
  { label: '5 Min', value: '5m', minutes: 5 },
  { label: '15 Min', value: '15m', minutes: 15 },
  { label: '1 Hour', value: '1h', minutes: 60 },
  { label: 'Custom', value: 'custom', minutes: 0 },
];

export const SEVERITY_CONFIG: Record<AlertSeverity, { color: string; bg: string; label: string }> = {
  critical: { color: '#ff2d55', bg: 'rgba(255,45,85,0.15)', label: 'Critical' },
  high: { color: '#ff6b35', bg: 'rgba(255,107,53,0.15)', label: 'High' },
  medium: { color: '#ffaa00', bg: 'rgba(255,170,0,0.15)', label: 'Medium' },
  low: { color: '#34c759', bg: 'rgba(52,199,89,0.15)', label: 'Low' },
  normal: { color: '#30d158', bg: 'rgba(48,209,88,0.15)', label: 'Normal' },
};

export const GAS_INFO: Record<string, { name: string; unit: string; color: string; icon: string }> = {
  CO: { name: 'Carbon Monoxide', unit: 'raw', color: '#ff6b35', icon: '🔴' },
  NO2: { name: 'Nitrogen Dioxide', unit: 'raw', color: '#ff2d55', icon: '🟣' },
  VOC: { name: 'Volatile Organic', unit: 'raw', color: '#8b5cf6', icon: '🟡' },
  ETH: { name: 'Ethanol', unit: 'raw', color: '#00d4ff', icon: '🔵' },
};
