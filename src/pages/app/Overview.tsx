import { motion } from 'framer-motion';
import {
  Wind, Heart, Gauge, Activity, Cpu, Wifi, Thermometer,
  Shield, AlertTriangle, Clock, TrendingUp, Zap, Brain
} from 'lucide-react';
import StatCard from '@/components/ui/StatCard';
import RiskGauge from '@/components/ui/RiskGauge';
import AlertBanner from '@/components/ui/AlertBanner';
import TrendChart from '@/components/charts/TrendChart';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { useTelemetryStore } from '@/stores/useTelemetryStore';
import { formatUptime, getWiFiLabel } from '@/utils/helpers';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } },
};

export default function Overview() {
  const { current, device, latestAlert, chartBuffer, thresholds } = useTelemetryStore();
  const isOnline = device?.status === 'online';

  if (!current) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Overview</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Mission Control</h2>
          <p className="text-sm text-sentinel-300 mt-0.5">
            Real-time environmental & physiological monitoring
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-sentinel-400">
          <Clock className="w-3.5 h-3.5" />
          {current.timestamp}
        </div>
      </div>

      {/* Active Alert Banner */}
      {latestAlert?.active && (
        <AlertBanner
          type="critical"
          title={`Active Alert: ${latestAlert.gasType}`}
          message={`Value: ${latestAlert.value} • ${current.triggerReason || 'Threshold exceeded'}`}
        />
      )}

      {/* Risk Gauges Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-4 flex justify-center">
          <RiskGauge
            value={current.aqiScore / 500}
            label="Air Quality Index"
            size={140}
          />
        </div>
        <div className="glass-card p-4 flex justify-center">
          <RiskGauge
            value={current.alertActive ? 0.95 : current.aqiScore > 150 ? 0.6 : 0.15}
            label="Threat Level"
            size={140}
          />
        </div>
        <div className="glass-card p-4 flex justify-center">
          <RiskGauge
            value={current.spO2 > 0 ? (100 - current.spO2) / 30 : 0}
            label="Physiological Risk"
            size={140}
          />
        </div>
        <div className="glass-card p-4 flex justify-center">
          <RiskGauge
            value={isOnline ? 0.05 : 1}
            label="System Health"
            size={140}
          />
        </div>
      </div>

      {/* Gas Sensor Cards */}
      <div>
        <h3 className="text-sm font-semibold text-sentinel-200 uppercase tracking-wider mb-3 flex items-center gap-2">
          <Wind className="w-4 h-4 text-accent-cyan" /> Environmental Sensors
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            label="CO"
            value={current.CO}
            unit="raw"
            color="#ff6b35"
            glowColor="#ff6b35"
            icon={<Thermometer className="w-5 h-5 text-[#ff6b35]" />}
            trend={current.CO > (thresholds?.CO || 1500) * 0.8 ? 'up' : 'stable'}
          />
          <StatCard
            label="NO₂"
            value={current.NO2}
            unit="raw"
            color="#ff2d55"
            glowColor="#ff2d55"
            icon={<Wind className="w-5 h-5 text-[#ff2d55]" />}
            trend={current.NO2 > (thresholds?.NO2 || 1000) * 0.8 ? 'up' : 'stable'}
          />
          <StatCard
            label="VOC"
            value={current.VOC}
            unit="raw"
            color="#8b5cf6"
            glowColor="#8b5cf6"
            icon={<Activity className="w-5 h-5 text-[#8b5cf6]" />}
          />
          <StatCard
            label="ETH"
            value={current.ETH}
            unit="raw"
            color="#00d4ff"
            glowColor="#00d4ff"
            icon={<Gauge className="w-5 h-5 text-[#00d4ff]" />}
          />
        </div>
      </div>

      {/* Biometrics & System Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          label="Heart Rate"
          value={current.heartRate || '—'}
          unit="BPM"
          color="#f43f5e"
          glowColor="#f43f5e"
          icon={<Heart className="w-5 h-5 text-[#f43f5e]" />}
        />
        <StatCard
          label="SpO₂"
          value={current.spO2 || '—'}
          unit="%"
          color="#10b981"
          glowColor="#10b981"
          icon={<Zap className="w-5 h-5 text-[#10b981]" />}
        />
        <StatCard
          label="Motion"
          value={current.accelMagnitude?.toFixed(2) || '0.00'}
          unit="g"
          color="#f59e0b"
          glowColor="#f59e0b"
          icon={<TrendingUp className="w-5 h-5 text-[#f59e0b]" />}
        />
        <StatCard
          label="AQI Score"
          value={current.aqiScore}
          unit="/500"
          color={current.aqiScore > 150 ? '#ff2d55' : current.aqiScore > 100 ? '#ffaa00' : '#30d158'}
          icon={<Shield className="w-5 h-5" style={{ color: current.aqiScore > 150 ? '#ff2d55' : '#30d158' }} />}
        />
      </div>

      {/* Device Info Row */}
      <div>
        <h3 className="text-sm font-semibold text-sentinel-200 uppercase tracking-wider mb-3 flex items-center gap-2">
          <Cpu className="w-4 h-4 text-accent-violet" /> Device Status
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <StatCard
            label="Status"
            value={isOnline ? 'Online' : 'Offline'}
            color={isOnline ? '#30d158' : '#ff2d55'}
            icon={<div className={`w-3 h-3 rounded-full ${isOnline ? 'bg-accent-emerald animate-pulse' : 'bg-risk-critical'}`} />}
          />
          <StatCard
            label="WiFi"
            value={device ? getWiFiLabel(device.wifiRSSI) : '—'}
            unit={device ? `${device.wifiRSSI}dBm` : ''}
            color="#00d4ff"
            icon={<Wifi className="w-5 h-5 text-accent-cyan" />}
          />
          <StatCard
            label="Uptime"
            value={device ? formatUptime(device.uptime) : '—'}
            color="#8b5cf6"
            icon={<Clock className="w-5 h-5 text-accent-violet" />}
          />
          <StatCard
            label="Firmware"
            value={device?.firmware || '—'}
            color="#f59e0b"
          />
          <StatCard
            label="Free Heap"
            value={device ? `${(device.freeHeap / 1024).toFixed(0)}` : '—'}
            unit="KB"
            color="#10b981"
            icon={<Brain className="w-5 h-5 text-accent-emerald" />}
          />
        </div>
      </div>

      {/* Sparkline Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TrendChart
          data={chartBuffer}
          dataKey="CO"
          color="#ff6b35"
          title="CO Trend"
          unit="Carbon Monoxide"
          threshold={thresholds?.CO}
          thresholdLabel="Limit"
          height={160}
        />
        <TrendChart
          data={chartBuffer}
          dataKey="NO2"
          color="#ff2d55"
          title="NO₂ Trend"
          unit="Nitrogen Dioxide"
          threshold={thresholds?.NO2}
          thresholdLabel="Limit"
          height={160}
        />
      </div>

      {/* Intelligence Modules */}
      <div>
        <h3 className="text-sm font-semibold text-sentinel-200 uppercase tracking-wider mb-3 flex items-center gap-2">
          <Brain className="w-4 h-4 text-accent-emerald" /> Intelligence Modules
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            label="Event Phase"
            value={current.eventPhase || 'PRE'}
            color={current.eventPhase === 'DURING' ? '#ff2d55' : current.eventPhase === 'POST' ? '#ffaa00' : '#30d158'}
            icon={<AlertTriangle className="w-5 h-5" style={{
              color: current.eventPhase === 'DURING' ? '#ff2d55' : '#30d158'
            }} />}
          />
          <StatCard
            label="Trigger Reason"
            value={current.triggerReason || 'NONE'}
            color="#00d4ff"
          />
          <StatCard
            label="Candidate"
            value={current.candidateReason || 'NONE'}
            color="#8b5cf6"
          />
          <StatCard
            label="Field Label"
            value={current.eventLabelRaw || 'NONE'}
            color="#f59e0b"
          />
        </div>
      </div>
    </motion.div>
  );
}
