import { motion } from 'framer-motion';
import {
  Cpu, Wifi, Clock, HardDrive, Signal, RefreshCw,
  Settings, MapPin, FileText
} from 'lucide-react';
import StatCard from '@/components/ui/StatCard';
import { useTelemetryStore } from '@/stores/useTelemetryStore';
import { formatUptime, getWiFiLabel, cn } from '@/utils/helpers';

export default function Devices() {
  const { device, current } = useTelemetryStore();
  const isOnline = device?.status === 'online';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <Cpu className="w-6 h-6 text-accent-violet" />
          Device Fleet
        </h2>
        <p className="text-sm text-sentinel-300 mt-0.5">
          Manage and monitor connected SentinelX devices
        </p>
      </div>

      {/* Device Card */}
      <div className="glass-card p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className={cn(
              "w-14 h-14 rounded-2xl flex items-center justify-center",
              isOnline ? "bg-accent-emerald/10" : "bg-risk-critical/10"
            )}>
              <Cpu className={cn("w-7 h-7", isOnline ? "text-accent-emerald" : "text-risk-critical")} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-sentinel-50">SentinelX Unit #001</h3>
              <div className="flex items-center gap-2 mt-0.5">
                <span className={cn(
                  "w-2 h-2 rounded-full",
                  isOnline ? "bg-accent-emerald animate-pulse" : "bg-risk-critical"
                )} />
                <span className={cn(
                  "text-xs font-medium uppercase tracking-wider",
                  isOnline ? "text-accent-emerald" : "text-risk-critical"
                )}>
                  {isOnline ? 'Online' : 'Offline'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <button className="p-2 rounded-lg bg-sentinel-700 text-sentinel-300 hover:text-white hover:bg-sentinel-600 transition-colors" title="Restart">
              <RefreshCw className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-lg bg-sentinel-700 text-sentinel-300 hover:text-white hover:bg-sentinel-600 transition-colors" title="Settings">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Device Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            label="Firmware"
            value={device?.firmware || '—'}
            color="#f59e0b"
            icon={<FileText className="w-5 h-5 text-[#f59e0b]" />}
          />
          <StatCard
            label="Uptime"
            value={device ? formatUptime(device.uptime) : '—'}
            color="#8b5cf6"
            icon={<Clock className="w-5 h-5 text-[#8b5cf6]" />}
          />
          <StatCard
            label="Free Heap"
            value={device ? `${(device.freeHeap / 1024).toFixed(0)}` : '—'}
            unit="KB"
            color="#00d4ff"
            icon={<HardDrive className="w-5 h-5 text-[#00d4ff]" />}
          />
          <StatCard
            label="WiFi RSSI"
            value={device?.wifiRSSI || '—'}
            unit="dBm"
            color="#10b981"
            icon={<Signal className="w-5 h-5 text-[#10b981]" />}
          />
        </div>

        {/* Device Details Table */}
        <div className="mt-6 space-y-3">
          <h4 className="text-sm font-semibold text-sentinel-200 uppercase tracking-wider">Details</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { label: 'IP Address', value: device?.ip || '—', icon: Wifi },
              { label: 'WiFi Network', value: device?.wifiSSID || '—', icon: Wifi },
              { label: 'WiFi Quality', value: device ? getWiFiLabel(device.wifiRSSI) : '—', icon: Signal },
              { label: 'Last Seen', value: device?.lastSeen || '—', icon: Clock },
              { label: 'Site', value: 'Main Factory — Floor 1', icon: MapPin },
              { label: 'Alert Status', value: current?.alertActive ? 'ACTIVE' : 'Clear', icon: current?.alertActive ? undefined : undefined },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-sentinel-800/50 border border-white/3">
                {Icon && <Icon className="w-4 h-4 text-sentinel-400 flex-shrink-0" />}
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] text-sentinel-500 uppercase tracking-wider">{label}</p>
                  <p className="text-sm text-sentinel-100 font-mono truncate">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Multi-device placeholder */}
      <div className="glass-card p-8 text-center border border-dashed border-white/10">
        <Cpu className="w-10 h-10 text-sentinel-500 mx-auto mb-3" />
        <h3 className="text-sm font-semibold text-sentinel-300">Fleet Expansion Ready</h3>
        <p className="text-xs text-sentinel-500 mt-1 max-w-sm mx-auto">
          SentinelX supports multi-device fleet management. Add more devices to monitor entire facilities.
        </p>
        <button className="mt-4 px-4 py-2 rounded-xl bg-accent-cyan/10 text-accent-cyan text-xs font-medium border border-accent-cyan/20 hover:bg-accent-cyan/20 transition-colors">
          + Add Device
        </button>
      </div>
    </motion.div>
  );
}

