import { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Clock } from 'lucide-react';
import TrendChart from '@/components/charts/TrendChart';
import { useTelemetryStore } from '@/stores/useTelemetryStore';
import { SkeletonChart } from '@/components/ui/Skeleton';
import { cn } from '@/utils/helpers';
import { TIME_RANGES } from '@/types';

export default function LiveMonitoring() {
  const { current, chartBuffer, debugHistory, thresholds } = useTelemetryStore();
  const [selectedRange, setSelectedRange] = useState('5m');

  const rangeMinutes = TIME_RANGES.find(r => r.value === selectedRange)?.minutes || 5;
  const pointsNeeded = Math.min(chartBuffer.length, rangeMinutes * 6); // ~10s intervals
  const displayData = chartBuffer.slice(-pointsNeeded);
  const debugDisplayData = debugHistory.slice(-pointsNeeded);

  if (!current) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Live Monitoring</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonChart key={i} />)}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header + Time Range */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Activity className="w-6 h-6 text-accent-cyan" />
            Live Monitoring
          </h2>
          <p className="text-sm text-sentinel-300 mt-0.5">
            Real-time sensor data visualization • {displayData.length} data points
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-sentinel-800 border border-white/5">
          {TIME_RANGES.filter(r => r.value !== 'custom').map((range) => (
            <button
              key={range.value}
              onClick={() => setSelectedRange(range.value)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                selectedRange === range.value
                  ? "bg-accent-cyan/20 text-accent-cyan"
                  : "text-sentinel-400 hover:text-white hover:bg-white/5"
              )}
            >
              <Clock className="w-3 h-3 inline mr-1" />
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Gas Sensor Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TrendChart
          data={displayData}
          dataKey="CO"
          color="#ff6b35"
          title="Carbon Monoxide (CO)"
          unit="Raw ADC"
          threshold={thresholds?.CO}
          thresholdLabel={`Limit: ${thresholds?.CO || 1500}`}
          height={220}
        />
        <TrendChart
          data={displayData}
          dataKey="NO2"
          color="#ff2d55"
          title="Nitrogen Dioxide (NO₂)"
          unit="Raw ADC"
          threshold={thresholds?.NO2}
          thresholdLabel={`Limit: ${thresholds?.NO2 || 1000}`}
          height={220}
        />
        <TrendChart
          data={displayData}
          dataKey="VOC"
          color="#8b5cf6"
          title="Volatile Organic Compounds"
          unit="Raw ADC"
          threshold={thresholds?.VOC}
          thresholdLabel={`Limit: ${thresholds?.VOC || 1200}`}
          height={220}
        />
        <TrendChart
          data={displayData}
          dataKey="ETH"
          color="#00d4ff"
          title="Ethanol (ETH)"
          unit="Raw ADC"
          threshold={thresholds?.ETH}
          thresholdLabel={`Limit: ${thresholds?.ETH || 1500}`}
          height={220}
        />
      </div>

      {/* Biometric Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TrendChart
          data={displayData}
          dataKey="heartRate"
          color="#f43f5e"
          title="Heart Rate"
          unit="BPM"
          height={200}
        />
        <TrendChart
          data={displayData}
          dataKey="spO2"
          color="#10b981"
          title="Blood Oxygen (SpO₂)"
          unit="%"
          height={200}
        />
      </div>

      {/* Motion & AQI */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TrendChart
          data={displayData}
          dataKey="accelMagnitude"
          color="#f59e0b"
          title="Motion Magnitude"
          unit="g-force"
          height={180}
        />
        <TrendChart
          data={displayData}
          dataKey="aqiScore"
          color="#00d4ff"
          title="AQI Score"
          unit="0-500 Scale"
          height={180}
        />
      </div>

      {/* Intelligence Modules */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <TrendChart
          data={debugDisplayData}
          dataKey="aps"
          color="#00d4ff"
          title="APS Score"
          unit="Adaptive Predictive Score"
          height={180}
        />
        <TrendChart
          data={debugDisplayData}
          dataKey="c_final"
          color="#8b5cf6"
          title="Confidence Score"
          unit="Combined Neural Confidence"
          height={180}
        />
        <TrendChart
          data={debugDisplayData}
          dataKey="t_load"
          color="#ff6b35"
          title="Toxic Load"
          unit="Cumulative Exposure EMA"
          height={180}
        />
      </div>
    </motion.div>
  );
}
