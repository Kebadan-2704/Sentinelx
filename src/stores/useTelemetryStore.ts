import { create } from 'zustand';
import type { TelemetryData, DeviceInfo, AlertEvent, Thresholds, HistoryEntry, DebugData } from '@/types';

interface TelemetryState {
  current: TelemetryData | null;
  device: DeviceInfo | null;
  latestAlert: AlertEvent | null;
  alertHistory: AlertEvent[];
  thresholds: Thresholds | null;
  history: HistoryEntry[];
  debugHistory: DebugData[];
  chartBuffer: TelemetryData[];
  maxBufferSize: number;
  lastUpdated: number;

  setCurrent: (data: TelemetryData) => void;
  setDevice: (data: DeviceInfo | null) => void;
  setLatestAlert: (alert: AlertEvent | null) => void;
  setAlertHistory: (alerts: AlertEvent[]) => void;
  setThresholds: (thresholds: Thresholds | null) => void;
  setHistory: (entries: HistoryEntry[]) => void;
  setDebugHistory: (entries: DebugData[]) => void;
  getAqiStatus: () => { label: string; color: string; severity: string };
  isDeviceOnline: () => boolean;
}

export const useTelemetryStore = create<TelemetryState>((set, get) => ({
  current: null,
  device: null,
  latestAlert: null,
  alertHistory: [],
  thresholds: null,
  history: [],
  debugHistory: [],
  chartBuffer: [],
  maxBufferSize: 360, // 1 hour at 10s intervals
  lastUpdated: 0,

  setCurrent: (data) =>
    set((state) => {
      const buffer = [...state.chartBuffer, data];
      if (buffer.length > state.maxBufferSize) {
        buffer.shift();
      }
      return { current: data, chartBuffer: buffer, lastUpdated: Date.now() };
    }),

  setDevice: (data) => set({ device: data }),
  setLatestAlert: (alert) => set({ latestAlert: alert }),
  setAlertHistory: (alerts) => set({ alertHistory: alerts }),
  setThresholds: (thresholds) => set({ thresholds }),
  setHistory: (entries) => set({ history: entries }),
  setDebugHistory: (entries) => set({ debugHistory: entries }),

  getAqiStatus: () => {
    const aqi = get().current?.aqiScore || 0;
    if (aqi <= 50) return { label: 'Good', color: '#30d158', severity: 'normal' };
    if (aqi <= 100) return { label: 'Moderate', color: '#f59e0b', severity: 'low' };
    if (aqi <= 150) return { label: 'Unhealthy (S)', color: '#ff6b35', severity: 'medium' };
    if (aqi <= 200) return { label: 'Unhealthy', color: '#ff2d55', severity: 'high' };
    if (aqi <= 300) return { label: 'Very Unhealthy', color: '#ff2d55', severity: 'critical' };
    return { label: 'Hazardous', color: '#8b0000', severity: 'critical' };
  },

  isDeviceOnline: () => {
    const device = get().device;
    if (!device) return false;
    if (device.status !== 'online') return false;
    // Check if lastSeen is within 60 seconds
    const lastSeen = new Date(device.lastSeen).getTime();
    return Date.now() - lastSeen < 60000;
  },
}));
