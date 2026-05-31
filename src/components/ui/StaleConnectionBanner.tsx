import { motion, AnimatePresence } from 'framer-motion';
import { WifiOff, RefreshCw } from 'lucide-react';
import { useTelemetryStore } from '@/stores/useTelemetryStore';
import { useEffect, useState } from 'react';

export default function StaleConnectionBanner() {
  const { lastUpdated, device } = useTelemetryStore();
  const [stale, setStale] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (lastUpdated === 0) {
        setStale(false);
        return;
      }
      const diff = Date.now() - lastUpdated;
      setStale(diff > 30000); // 30 seconds without update
    }, 5000);

    return () => clearInterval(interval);
  }, [lastUpdated]);

  const isOffline = device?.status !== 'online';

  if (!stale && !isOffline) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-risk-high/10 border border-risk-high/30 mb-4"
      >
        <WifiOff className="w-4 h-4 text-risk-high flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-risk-high">
            {isOffline ? 'Device Offline' : 'Stale Connection'}
          </p>
          <p className="text-[10px] text-sentinel-400">
            {isOffline
              ? 'The device has reported offline status. Check power and WiFi connectivity.'
              : `No data received for ${Math.round((Date.now() - lastUpdated) / 1000)}s. Waiting for next telemetry update...`
            }
          </p>
        </div>
        <button
          onClick={() => window.location.reload()}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
            bg-risk-high/10 text-risk-high border border-risk-high/20
            hover:bg-risk-high/20 transition-colors flex-shrink-0"
        >
          <RefreshCw className="w-3 h-3" />
          Reconnect
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
