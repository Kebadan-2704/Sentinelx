import { ref, onValue, set, push, type Unsubscribe } from 'firebase/database';
import { db } from '@/firebase/config';
import type { Thresholds, ThresholdChangeLog } from '@/types';

const BASE = 'safety-device';

/** Subscribe to current thresholds */
export const subscribeThresholds = (
  callback: (thresholds: Thresholds | null) => void
): Unsubscribe => {
  const dbRef = ref(db, `${BASE}/thresholds`);
  return onValue(dbRef, (snapshot) => {
    callback(snapshot.exists() ? (snapshot.val() as Thresholds) : null);
  });
};

/** Update thresholds (admin only) */
export const updateThresholds = async (
  thresholds: Thresholds,
  previousThresholds: Thresholds,
  changedBy: string
) => {
  // Write new thresholds to device config path (where ESP32 reads from)
  await set(ref(db, `config/thresholds`), thresholds);
  // Also mirror to safety-device/thresholds for display
  await set(ref(db, `${BASE}/thresholds`), thresholds);
  // Log the change
  const log: ThresholdChangeLog = {
    changedBy,
    changedAt: new Date().toISOString(),
    previous: previousThresholds,
    updated: thresholds,
  };
  await push(ref(db, `${BASE}/threshold_changelog`), log);
};

/** Subscribe to threshold change log */
export const subscribeThresholdLog = (
  callback: (logs: ThresholdChangeLog[]) => void
): Unsubscribe => {
  const dbRef = ref(db, `${BASE}/threshold_changelog`);
  return onValue(dbRef, (snapshot) => {
    if (snapshot.exists()) {
      const data = snapshot.val();
      const logs = Object.values(data) as ThresholdChangeLog[];
      logs.sort((a, b) => new Date(b.changedAt).getTime() - new Date(a.changedAt).getTime());
      callback(logs);
    } else {
      callback([]);
    }
  });
};
