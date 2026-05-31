import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, Save, RotateCcw, Clock, ShieldAlert } from 'lucide-react';
import { useTelemetryStore } from '@/stores/useTelemetryStore';
import { useAuthStore } from '@/stores/useAuthStore';
import { updateThresholds, subscribeThresholdLog } from '@/services/thresholdService';
import type { Thresholds, ThresholdChangeLog } from '@/types';

export default function ThresholdControl() {
  const { thresholds } = useTelemetryStore();
  const { profile, hasPermission } = useAuthStore();
  const isAdmin = hasPermission('admin');

  const [form, setForm] = useState<Thresholds>({ CO: 1500, NO2: 1000, VOC: 1200, ETH: 1500 });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [changelog, setChangelog] = useState<ThresholdChangeLog[]>([]);

  useEffect(() => {
    if (thresholds) setForm(thresholds);
  }, [thresholds]);

  useEffect(() => {
    const unsub = subscribeThresholdLog(setChangelog);
    return unsub;
  }, []);

  const handleSave = async () => {
    if (!thresholds || !profile) return;
    setSaving(true);
    try {
      await updateThresholds(form, thresholds, profile.email);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error('Threshold save failed:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    if (thresholds) setForm(thresholds);
  };

  const gases = [
    { key: 'CO' as const, label: 'Carbon Monoxide', color: '#ff6b35', max: 5000 },
    { key: 'NO2' as const, label: 'Nitrogen Dioxide', color: '#ff2d55', max: 5000 },
    { key: 'VOC' as const, label: 'Volatile Organic Compounds', color: '#8b5cf6', max: 5000 },
    { key: 'ETH' as const, label: 'Ethanol', color: '#00d4ff', max: 5000 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <SlidersHorizontal className="w-6 h-6 text-accent-amber" />
          Threshold Control
        </h2>
        <p className="text-sm text-sentinel-300 mt-0.5">
          Configure gas alert trigger limits — synced to device in real-time
        </p>
      </div>

      {!isAdmin && (
        <div className="glass-card p-4 border border-risk-medium/30 bg-risk-medium/5">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-risk-medium" />
            <p className="text-sm text-risk-medium font-medium">
              Admin access required to modify thresholds
            </p>
          </div>
        </div>
      )}

      {/* Threshold Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {gases.map(({ key, label, color, max }) => (
          <div key={key} className="glass-card p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-semibold text-sentinel-100">{key}</h3>
                <p className="text-[10px] text-sentinel-400">{label}</p>
              </div>
              <span className="text-xl font-bold font-mono" style={{ color }}>
                {form[key]}
              </span>
            </div>
            <input
              type="range"
              min={100}
              max={max}
              step={50}
              value={form[key]}
              disabled={!isAdmin}
              onChange={(e) => setForm({ ...form, [key]: parseInt(e.target.value) })}
              className="w-full h-2 rounded-full appearance-none cursor-pointer bg-sentinel-700
                disabled:opacity-40 disabled:cursor-not-allowed
                [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
                [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2"
              style={{
                '--thumb-color': color,
              } as React.CSSProperties}
            />
            <div className="flex justify-between text-[10px] text-sentinel-500 mt-1">
              <span>100</span>
              <span>Current: {thresholds?.[key] || '—'}</span>
              <span>{max}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Actions */}
      {isAdmin && (
        <div className="flex items-center gap-3">
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600
              text-white text-sm font-semibold shadow-lg shadow-cyan-500/20
              hover:from-cyan-500 hover:to-blue-500 transition-all disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : saved ? '✓ Saved!' : 'Save & Push to Device'}
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sentinel-800 border border-white/5
              text-sentinel-300 text-sm hover:text-white transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>
      )}

      {/* Change Log */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold text-sentinel-200 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Clock className="w-4 h-4" />
          Change History
        </h3>
        {changelog.length === 0 ? (
          <p className="text-xs text-sentinel-500 text-center py-6">No threshold changes recorded</p>
        ) : (
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {changelog.slice(0, 10).map((log, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-sentinel-800/50 border border-white/3">
                <div className="w-2 h-2 rounded-full bg-accent-cyan mt-1.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-sentinel-100">
                    <span className="font-medium">{log.changedBy}</span> updated thresholds
                  </p>
                  <p className="text-[10px] text-sentinel-500 mt-0.5 font-mono">
                    CO: {log.previous.CO}→{log.updated.CO} •
                    NO₂: {log.previous.NO2}→{log.updated.NO2} •
                    VOC: {log.previous.VOC}→{log.updated.VOC} •
                    ETH: {log.previous.ETH}→{log.updated.ETH}
                  </p>
                  <p className="text-[10px] text-sentinel-500 mt-0.5">{log.changedAt}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
