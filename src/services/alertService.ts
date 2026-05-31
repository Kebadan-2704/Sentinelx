import { ref, onValue, query, orderByChild, limitToLast, set, push, type Unsubscribe } from 'firebase/database';
import { db } from '@/firebase/config';
import type { AlertEvent } from '@/types';

const BASE = 'safety-device';

/** Subscribe to latest alert */
export const subscribeLatestAlert = (
  callback: (alert: AlertEvent | null) => void
): Unsubscribe => {
  const dbRef = ref(db, `${BASE}/alerts/latest`);
  return onValue(dbRef, (snapshot) => {
    callback(snapshot.exists() ? (snapshot.val() as AlertEvent) : null);
  });
};

/** Subscribe to alert history */
export const subscribeAlertHistory = (
  limit: number,
  callback: (alerts: AlertEvent[]) => void
): Unsubscribe => {
  const dbRef = query(
    ref(db, `${BASE}/alerts/history`),
    orderByChild('epochTime'),
    limitToLast(limit)
  );
  return onValue(dbRef, (snapshot) => {
    if (snapshot.exists()) {
      const data = snapshot.val();
      const alerts = Object.keys(data).map((key) => ({
        ...data[key],
        id: key,
      })) as AlertEvent[];
      alerts.sort((a, b) => (b.epochTime || 0) - (a.epochTime || 0));
      callback(alerts);
    } else {
      callback([]);
    }
  });
};

/** Acknowledge an alert */
export const acknowledgeAlert = async (alertId: string, userId: string) => {
  await set(ref(db, `${BASE}/alerts/history/${alertId}/acknowledged`), true);
  await set(ref(db, `${BASE}/alerts/history/${alertId}/acknowledgedBy`), userId);
  await set(ref(db, `${BASE}/alerts/history/${alertId}/acknowledgedAt`), new Date().toISOString());
};

/** Add a note to an alert */
export const addAlertNote = async (alertId: string, note: string) => {
  await push(ref(db, `${BASE}/alerts/history/${alertId}/notes`), {
    text: note,
    createdAt: new Date().toISOString(),
  });
};
