import { ref, onValue, set, type Unsubscribe } from 'firebase/database';
import { db } from '@/firebase/config';
import type { DeviceInfo } from '@/types';

const BASE = 'safety-device';

/** Subscribe to device info */
export const subscribeDevice = (
  callback: (device: DeviceInfo | null) => void
): Unsubscribe => {
  const dbRef = ref(db, `${BASE}/device`);
  return onValue(dbRef, (snapshot) => {
    callback(snapshot.exists() ? (snapshot.val() as DeviceInfo) : null);
  });
};

/** Rename device */
export const renameDevice = async (name: string) => {
  await set(ref(db, `${BASE}/device/displayName`), name);
};

/** Assign device to site */
export const assignDeviceSite = async (site: string) => {
  await set(ref(db, `${BASE}/device/site`), site);
};

/** Add maintenance note */
export const addMaintenanceNote = async (note: string) => {
  await set(ref(db, `${BASE}/device/maintenanceNote`), {
    text: note,
    createdAt: new Date().toISOString(),
  });
};
