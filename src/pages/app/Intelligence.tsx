import { motion } from 'framer-motion';
import {
  Brain, ShieldCheck, Flame, TrendingUp, Activity,
  AlertTriangle, Zap, HeartPulse, Footprints, Gauge
} from 'lucide-react';
import StatCard from '@/components/ui/StatCard';
import RiskGauge from '@/components/ui/RiskGauge';
import TrendChart from '@/components/charts/TrendChart';
import { SkeletonCard, SkeletonChart } from '@/components/ui/Skeleton';
import { useTelemetryStore } from '@/stores/useTelemetryStore';

export default function Intelligence() {
  const { current, chartBuffer, debugHistory } = useTelemetryStore();

  if (!current) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Intelligence Modules</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => <SkeletonChart key={i} />)}
        </div>
      </div>
    );
  }

  // Extract debug values from latest debug history entry
  const latestDebug = debugHistory.length > 0 ? debugHistory[debugHistory.length - 1] : null;

  const apsScore = latestDebug?.aps ?? latestDebug?.raw_aps ?? 0;
  const confidenceFinal = latestDebug?.c_final ?? 0;
  const toxicLoad = latestDebug?.t_load ?? 0;
  const confidenceEkf = latestDebug?.c_ekf ?? 0;
  const crossCorrelation = latestDebug?.d_cross ?? 0;
  const healthSpo2 = latestDebug?.health_spo2 ?? 0;
  const lPenalty = latestDebug?.l_penalty ?? 0;
  const thresholdUsed = latestDebug?.threshold_used ?? 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <Brain className="w-6 h-6 text-accent-emerald" />
          Intelligence Modules
        </h2>
        <p className="text-sm text-sentinel-300 mt-0.5">
          Patented ECATF decision architecture — live sensor fusion analytics
        </p>
      </div>

      {/* ═══ APS Engine ═══ */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-bold text-accent-cyan uppercase tracking-wider mb-4 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4" /> Adaptive Predictive Scoring (APS) Engine
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div className="flex justify-center">
            <RiskGauge
              value={Math.min(apsScore, 1)}
              label="APS Score"
              size={130}
            />
          </div>
          <StatCard
            label="Raw APS"
            value={(latestDebug?.raw_aps ?? 0).toFixed(3)}
            color="#00d4ff"
            icon={<Gauge className="w-5 h-5 text-accent-cyan" />}
          />
          <StatCard
            label="Threshold Used"
            value={thresholdUsed.toFixed(3)}
            color="#f59e0b"
            icon={<AlertTriangle className="w-5 h-5 text-accent-amber" />}
          />
          <StatCard
            label="Event Phase"
            value={current.eventPhase || 'PRE'}
            color={current.eventPhase === 'DURING' ? '#ff2d55' : current.eventPhase === 'POST' ? '#ffaa00' : '#30d158'}
            icon={<Activity className="w-5 h-5" style={{ color: current.eventPhase === 'DURING' ? '#ff2d55' : '#30d158' }} />}
          />
        </div>
        <TrendChart
          data={debugHistory}
          dataKey="aps"
          color="#00d4ff"
          title="APS Score Over Time"
          unit="Adaptive Predictive Score"
          height={180}
        />
      </div>

      {/* ═══ Confidence Engine ═══ */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-bold text-accent-violet uppercase tracking-wider mb-4 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4" /> Confidence Scoring Engine
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
          <div className="flex justify-center">
            <RiskGauge
              value={Math.min(confidenceFinal, 1)}
              label="Final Confidence"
              size={130}
            />
          </div>
          <StatCard
            label="EKF Residual"
            value={confidenceEkf.toFixed(3)}
            color="#8b5cf6"
            icon={<Brain className="w-5 h-5 text-accent-violet" />}
          />
          <StatCard
            label="Cross-Modal"
            value={crossCorrelation.toFixed(3)}
            color="#00d4ff"
            icon={<Zap className="w-5 h-5 text-accent-cyan" />}
          />
          <StatCard
            label="SpO₂ Health"
            value={healthSpo2.toFixed(3)}
            color="#10b981"
            icon={<HeartPulse className="w-5 h-5 text-accent-emerald" />}
          />
          <StatCard
            label="Load Penalty"
            value={lPenalty.toFixed(3)}
            color="#f43f5e"
            icon={<Flame className="w-5 h-5 text-risk-critical" />}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TrendChart
            data={debugHistory}
            dataKey="c_final"
            color="#8b5cf6"
            title="Confidence (Final)"
            unit="c_final = c_ekf × d_cross × health × (1-penalty)"
            height={160}
          />
          <TrendChart
            data={debugHistory}
            dataKey="c_ekf"
            color="#00d4ff"
            title="EKF Residual Confidence"
            unit="Kalman filter innovation score"
            height={160}
          />
        </div>
      </div>

      {/* ═══ Toxic Load Tracker ═══ */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-bold text-risk-high uppercase tracking-wider mb-4 flex items-center gap-2">
          <Flame className="w-4 h-4" /> Toxic Load Accumulation
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
          <div className="flex justify-center">
            <RiskGauge
              value={Math.min(toxicLoad / 2, 1)}
              label="Toxic Load"
              size={130}
            />
          </div>
          <StatCard
            label="Cumulative Load"
            value={toxicLoad.toFixed(4)}
            color="#ff6b35"
            glowColor="#ff6b35"
            icon={<Flame className="w-5 h-5 text-risk-high" />}
          />
          <StatCard
            label="Load Status"
            value={toxicLoad > 1.5 ? 'CRITICAL' : toxicLoad > 1.0 ? 'HIGH' : toxicLoad > 0.5 ? 'ELEVATED' : 'NORMAL'}
            color={toxicLoad > 1.0 ? '#ff2d55' : toxicLoad > 0.5 ? '#ffaa00' : '#30d158'}
            icon={<TrendingUp className="w-5 h-5" style={{ color: toxicLoad > 1.0 ? '#ff2d55' : '#30d158' }} />}
          />
        </div>
        <TrendChart
          data={debugHistory}
          dataKey="t_load"
          color="#ff6b35"
          title="Toxic Load Over Time"
          unit="Exponential moving average accumulation"
          height={180}
        />
      </div>

      {/* ═══ Predictive Risk + Fall Detection ═══ */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Predictive Risk */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-bold text-risk-critical uppercase tracking-wider mb-4 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" /> Predictive Risk
          </h3>
          <div className="space-y-4">
            <StatCard
              label="Alert Active"
              value={current.alertActive ? 'YES' : 'NO'}
              color={current.alertActive ? '#ff2d55' : '#30d158'}
              glowColor={current.alertActive ? '#ff2d55' : '#30d158'}
              icon={<AlertTriangle className="w-5 h-5" style={{ color: current.alertActive ? '#ff2d55' : '#30d158' }} />}
            />
            <StatCard
              label="Trigger Reason"
              value={current.triggerReason || 'NONE'}
              color="#00d4ff"
            />
            <StatCard
              label="Candidate Reason"
              value={current.candidateReason || 'NONE'}
              color="#8b5cf6"
            />
            <StatCard
              label="Event Label"
              value={current.eventLabelRaw || 'NONE'}
              color="#f59e0b"
            />
            <div className="p-3 rounded-xl bg-sentinel-800/50 border border-white/3">
              <p className="text-[10px] text-sentinel-500 uppercase tracking-wider">Rising Hazard Indicator</p>
              <div className="mt-2 h-2 rounded-full bg-sentinel-700 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  initial={{ width: '0%' }}
                  animate={{
                    width: `${Math.min(100, (apsScore * 100))}%`,
                    backgroundColor: apsScore > 0.7 ? '#ff2d55' : apsScore > 0.4 ? '#ffaa00' : '#30d158',
                  }}
                  transition={{ duration: 0.8 }}
                />
              </div>
              <p className="text-xs text-sentinel-300 mt-1 font-mono">
                {(apsScore * 100).toFixed(1)}% toward alert trigger
              </p>
            </div>
          </div>
        </div>

        {/* Fall Detection */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-bold text-accent-amber uppercase tracking-wider mb-4 flex items-center gap-2">
            <Footprints className="w-4 h-4" /> Fall Detection & Motion
          </h3>
          <div className="space-y-4">
            <StatCard
              label="Motion Magnitude"
              value={current.accelMagnitude?.toFixed(3) || '0.000'}
              unit="g"
              color="#f59e0b"
              glowColor="#f59e0b"
              icon={<Activity className="w-5 h-5 text-accent-amber" />}
            />
            <StatCard
              label="Impact Status"
              value={
                current.accelMagnitude > 2.5 ? 'FALL DETECTED'
                : current.accelMagnitude > 1.8 ? 'HIGH IMPACT'
                : current.accelMagnitude > 1.2 ? 'MOVEMENT'
                : 'STATIONARY'
              }
              color={
                current.accelMagnitude > 2.5 ? '#ff2d55'
                : current.accelMagnitude > 1.8 ? '#ff6b35'
                : current.accelMagnitude > 1.2 ? '#f59e0b'
                : '#30d158'
              }
              icon={<Footprints className="w-5 h-5" style={{
                color: current.accelMagnitude > 2.5 ? '#ff2d55' : '#30d158'
              }} />}
            />
            <StatCard
              label="Alert Gas"
              value={current.alertGas || 'NONE'}
              color="#8b5cf6"
            />
            <TrendChart
              data={chartBuffer}
              dataKey="accelMagnitude"
              color="#f59e0b"
              title="Motion Timeline"
              unit="Accelerometer magnitude"
              height={150}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
