import { ref, onValue, query, orderByChild, limitToLast, type Unsubscribe } from 'firebase/database';
import { db } from '@/firebase/config';
import type { TelemetryData, HistoryEntry, DebugData } from '@/types';

const BASE = 'safety-device';

/** Subscribe to live /current telemetry */
export const subscribeTelemetry = (
  callback: (data: TelemetryData) => void
): Unsubscribe => {
  const dbRef = ref(db, `${BASE}/current`);
  return onValue(dbRef, (snapshot) => {
    if (snapshot.exists()) {
      callback(snapshot.val() as TelemetryData);
    }
  });
};

/** Subscribe to history with limit */
export const subscribeHistory = (
  limit: number,
  callback: (entries: HistoryEntry[]) => void
): Unsubscribe => {
  const dbRef = query(
    ref(db, `${BASE}/history`),
    orderByChild('epochTime'),
    limitToLast(limit)
  );
  return onValue(dbRef, (snapshot) => {
    if (snapshot.exists()) {
      const data = snapshot.val();
      const entries = Object.keys(data).map((key) => ({
        ...data[key],
        id: key,
      })) as HistoryEntry[];
      entries.sort((a, b) => (a.epochTime || 0) - (b.epochTime || 0));
      callback(entries);
    } else {
      callback([]);
    }
  });
};

/** Subscribe to debug/confidence data */
export const subscribeDebugHistory = (
  limit: number,
  callback: (entries: DebugData[]) => void
): Unsubscribe => {
  const dbRef = query(
    ref(db, `${BASE}/debug_history`),
    orderByChild('epochTime'),
    limitToLast(limit)
  );
  return onValue(dbRef, (snapshot) => {
    if (snapshot.exists()) {
      const data = snapshot.val();
      const entries = Object.keys(data).map((key) => ({
        ...data[key],
        id: key,
      })) as DebugData[];
      entries.sort((a, b) => (a.epochTime || 0) - (b.epochTime || 0));
      callback(entries);
    } else {
      callback([]);
    }
  });
};
