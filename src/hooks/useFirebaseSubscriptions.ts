import { useEffect, useRef } from 'react';
import { subscribeTelemetry, subscribeHistory, subscribeDebugHistory } from '@/services/telemetryService';
import { subscribeDevice } from '@/services/deviceService';
import { subscribeLatestAlert, subscribeAlertHistory } from '@/services/alertService';
import { subscribeThresholds } from '@/services/thresholdService';
import { useTelemetryStore } from '@/stores/useTelemetryStore';

/** Master hook — subscribes to all Firebase listeners and pipes to Zustand */
export function useFirebaseSubscriptions() {
  const mounted = useRef(false);
  const {
    setCurrent,
    setDevice,
    setLatestAlert,
    setAlertHistory,
    setThresholds,
    setHistory,
    setDebugHistory,
  } = useTelemetryStore();

  useEffect(() => {
    if (mounted.current) return;
    mounted.current = true;

    const unsubs = [
      subscribeTelemetry(setCurrent),
      subscribeDevice(setDevice),
      subscribeLatestAlert(setLatestAlert),
      subscribeAlertHistory(100, setAlertHistory),
      subscribeThresholds(setThresholds),
      subscribeHistory(200, setHistory),
      subscribeDebugHistory(100, setDebugHistory),
    ];

    return () => {
      unsubs.forEach((unsub) => unsub());
      mounted.current = false;
    };
  }, []);
}
