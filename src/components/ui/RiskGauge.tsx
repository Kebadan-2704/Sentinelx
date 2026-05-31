import { useMemo } from 'react';
import { motion } from 'framer-motion';

interface RiskGaugeProps {
  value: number;      // 0 to 1
  label: string;
  size?: number;
  showValue?: boolean;
}

export default function RiskGauge({ value, label, size = 120, showValue = true }: RiskGaugeProps) {
  const clampedValue = Math.min(Math.max(value, 0), 1);

  const { color, statusLabel } = useMemo(() => {
    if (clampedValue >= 0.85) return { color: '#ff2d55', statusLabel: 'CRITICAL' };
    if (clampedValue >= 0.7) return { color: '#ff6b35', statusLabel: 'HIGH' };
    if (clampedValue >= 0.5) return { color: '#ffaa00', statusLabel: 'MEDIUM' };
    if (clampedValue >= 0.3) return { color: '#f59e0b', statusLabel: 'LOW' };
    return { color: '#30d158', statusLabel: 'SAFE' };
  }, [clampedValue]);

  const radius = (size - 16) / 2;
  const circumference = Math.PI * radius; // half circle
  const strokeDashoffset = circumference * (1 - clampedValue);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size / 2 + 20 }}>
        <svg width={size} height={size / 2 + 10} viewBox={`0 0 ${size} ${size / 2 + 10}`}>
          {/* Background arc */}
          <path
            d={`M 8 ${size / 2 + 2} A ${radius} ${radius} 0 0 1 ${size - 8} ${size / 2 + 2}`}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Value arc */}
          <motion.path
            d={`M 8 ${size / 2 + 2} A ${radius} ${radius} 0 0 1 ${size - 8} ${size / 2 + 2}`}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            style={{ filter: `drop-shadow(0 0 8px ${color}60)` }}
          />
        </svg>

        {/* Center value */}
        {showValue && (
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-1">
            <span className="text-2xl font-bold font-mono" style={{ color }}>
              {(clampedValue * 100).toFixed(0)}%
            </span>
          </div>
        )}
      </div>

      <div className="text-center -mt-1">
        <span
          className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full"
          style={{ color, background: `${color}15` }}
        >
          {statusLabel}
        </span>
        <p className="text-xs text-sentinel-300 mt-1">{label}</p>
      </div>
    </div>
  );
}
