import { motion } from 'framer-motion';
import { cn } from '@/utils/helpers';

interface AlertBannerProps {
  type: 'critical' | 'warning' | 'info' | 'success';
  title: string;
  message?: string;
  onDismiss?: () => void;
  className?: string;
}

const BANNER_STYLES = {
  critical: {
    bg: 'bg-risk-critical/10 border-risk-critical/30',
    text: 'text-risk-critical',
    icon: '🚨',
  },
  warning: {
    bg: 'bg-risk-medium/10 border-risk-medium/30',
    text: 'text-risk-medium',
    icon: '⚠️',
  },
  info: {
    bg: 'bg-accent-cyan/10 border-accent-cyan/30',
    text: 'text-accent-cyan',
    icon: 'ℹ️',
  },
  success: {
    bg: 'bg-accent-emerald/10 border-accent-emerald/30',
    text: 'text-accent-emerald',
    icon: '✅',
  },
};

export default function AlertBanner({ type, title, message, onDismiss, className }: AlertBannerProps) {
  const style = BANNER_STYLES[type];
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-xl border",
        style.bg,
        type === 'critical' && 'animate-pulse-glow',
        className
      )}
    >
      <span className="text-lg">{style.icon}</span>
      <div className="flex-1 min-w-0">
        <p className={cn("text-sm font-semibold", style.text)}>{title}</p>
        {message && <p className="text-xs text-sentinel-300 mt-0.5">{message}</p>}
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="text-sentinel-400 hover:text-white text-sm px-2"
        >
          ✕
        </button>
      )}
    </motion.div>
  );
}
