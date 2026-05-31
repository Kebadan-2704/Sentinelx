import { ref, get } from 'firebase/database';
import { db } from '@/firebase/config';
import type { HistoryEntry, AlertEvent } from '@/types';

const BASE = 'safety-device';

/** Fetch history range for report generation */
export const fetchHistoryRange = async (
  startEpoch: number,
  endEpoch: number
): Promise<HistoryEntry[]> => {
  const snapshot = await get(ref(db, `${BASE}/history`));
  if (!snapshot.exists()) return [];
  const data = snapshot.val();
  const entries = Object.values(data) as HistoryEntry[];
  return entries.filter(e => {
    const epoch = e.epochTime || 0;
    return epoch >= startEpoch && epoch <= endEpoch;
  }).sort((a, b) => (a.epochTime || 0) - (b.epochTime || 0));
};

/** Fetch alert history for report */
export const fetchAlertHistoryRange = async (
  startEpoch: number,
  endEpoch: number
): Promise<AlertEvent[]> => {
  const snapshot = await get(ref(db, `${BASE}/alerts/history`));
  if (!snapshot.exists()) return [];
  const data = snapshot.val();
  const alerts = Object.values(data) as AlertEvent[];
  return alerts.filter(a => {
    const epoch = a.epochTime || 0;
    return epoch >= startEpoch && epoch <= endEpoch;
  }).sort((a, b) => (b.epochTime || 0) - (a.epochTime || 0));
};

/** Generate CSV from data */
export const generateCSV = (data: Record<string, unknown>[], filename: string) => {
  if (!data.length) return;
  const headers = Object.keys(data[0]);
  const csv = [
    headers.join(','),
    ...data.map(row =>
      headers.map(h => {
        const val = row[h];
        const str = typeof val === 'string' ? `"${val.replace(/"/g, '""')}"` : String(val ?? '');
        return str;
      }).join(',')
    ),
  ].join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  URL.revokeObjectURL(url);
};

/** Generate daily summary stats */
export const computeDailySummary = (entries: HistoryEntry[]) => {
  if (!entries.length) return null;
  const avgAqi = entries.reduce((s, e) => s + (e.aqiScore || 0), 0) / entries.length;
  const maxCO = Math.max(...entries.map(e => e.CO || 0));
  const maxNO2 = Math.max(...entries.map(e => e.NO2 || 0));
  const maxVOC = Math.max(...entries.map(e => e.VOC || 0));
  const maxETH = Math.max(...entries.map(e => e.ETH || 0));
  const avgHR = entries.filter(e => e.heartRate > 0)
    .reduce((s, e, _, a) => s + e.heartRate / a.length, 0);
  const minSpO2 = Math.min(...entries.filter(e => e.spO2 > 0).map(e => e.spO2));

  return {
    dataPoints: entries.length,
    avgAqi: avgAqi.toFixed(1),
    maxCO, maxNO2, maxVOC, maxETH,
    avgHR: avgHR.toFixed(0),
    minSpO2: isFinite(minSpO2) ? minSpO2 : 0,
    period: {
      start: entries[0]?.timestamp || '',
      end: entries[entries.length - 1]?.timestamp || '',
    },
  };
};
