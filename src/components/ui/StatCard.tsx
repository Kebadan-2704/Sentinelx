import { motion } from 'framer-motion';
import { cn } from '@/utils/helpers';
import type { ReactNode } from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  icon?: ReactNode;
  color?: string;
  trend?: 'up' | 'down' | 'stable';
  trendValue?: string;
  glowColor?: string;
  className?: string;
  onClick?: () => void;
}

export default function StatCard({
  label, value, unit, icon, color = '#00d4ff',
  trend, trendValue, glowColor, className, onClick,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2, scale: 1.01 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className={cn(
        "glass-card p-4 cursor-default relative overflow-hidden group",
        onClick && "cursor-pointer",
        className
      )}
      style={glowColor ? {
        boxShadow: `0 0 30px ${glowColor}15, 0 0 60px ${glowColor}05`,
      } : undefined}
    >
      {/* Background gradient accent */}
      <div
        className="absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity"
        style={{ background: color }}
      />

      <div className="flex items-start justify-between relative z-10">
        <div className="flex-1">
          <p className="text-xs font-medium text-sentinel-300 uppercase tracking-wider mb-1">
            {label}
          </p>
          <div className="flex items-baseline gap-1.5">
            <span
              className="text-2xl font-bold font-mono tracking-tight"
              style={{ color }}
            >
              {value}
            </span>
            {unit && (
              <span className="text-xs text-sentinel-400 font-medium">{unit}</span>
            )}
          </div>
          {trend && (
            <div className="flex items-center gap-1 mt-1.5">
              <span className={cn(
                "text-xs font-medium",
                trend === 'up' ? 'text-risk-high' : trend === 'down' ? 'text-accent-emerald' : 'text-sentinel-300'
              )}>
                {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'} {trendValue}
              </span>
            </div>
          )}
        </div>
        {icon && (
          <div
            className="p-2.5 rounded-xl"
            style={{ background: `${color}15` }}
          >
            {icon}
          </div>
        )}
      </div>
    </motion.div>
  );
}
