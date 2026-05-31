import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Merge Tailwind classes safely */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format relative time (e.g., "2m ago") */
export function timeAgo(dateStr: string): string {
  const now = Date.now();
  const then = new Date(dateStr).getTime();
  const diff = Math.floor((now - then) / 1000);
  if (diff < 5) return 'just now';
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

/** Format uptime from seconds */
export function formatUptime(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 24) {
    const d = Math.floor(h / 24);
    return `${d}d ${h % 24}h`;
  }
  return `${h}h ${m}m`;
}

/** Get severity color */
export function getSeverityColor(value: number, threshold: number): string {
  const ratio = value / threshold;
  if (ratio >= 1) return '#ff2d55';
  if (ratio >= 0.8) return '#ff6b35';
  if (ratio >= 0.6) return '#ffaa00';
  if (ratio >= 0.4) return '#f59e0b';
  return '#30d158';
}

/** Format number with commas */
export function formatNumber(n: number): string {
  return new Intl.NumberFormat().format(n);
}

/** Clamp a value */
export function clamp(val: number, min: number, max: number): number {
  return Math.min(Math.max(val, min), max);
}

/** Get WiFi signal label */
export function getWiFiLabel(rssi: number): string {
  if (rssi >= -50) return 'Excellent';
  if (rssi >= -60) return 'Good';
  if (rssi >= -70) return 'Fair';
  if (rssi >= -80) return 'Weak';
  return 'Very Weak';
}

/** Determine alert severity from gas type and value */
export function inferSeverity(gasType: string, value: number): 'critical' | 'high' | 'medium' | 'low' {
  if (gasType === 'SOS' || gasType === 'FALL' || gasType === 'PHYSIOLOGICAL_HAZARD') return 'critical';
  if (value > 2000) return 'critical';
  if (value > 1500) return 'high';
  if (value > 1000) return 'medium';
  return 'low';
}
