import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, CheckCircle, Filter, Download, Clock, MessageSquare } from 'lucide-react';
import { useTelemetryStore } from '@/stores/useTelemetryStore';
import { useAuthStore } from '@/stores/useAuthStore';
import { acknowledgeAlert } from '@/services/alertService';
import { inferSeverity, timeAgo, cn } from '@/utils/helpers';
import { SEVERITY_CONFIG } from '@/types';
import AlertBanner from '@/components/ui/AlertBanner';

export default function Alerts() {
  const { latestAlert, alertHistory } = useTelemetryStore();
  const { user } = useAuthStore();
  const [filterSeverity, setFilterSeverity] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAlerts = alertHistory.filter((alert) => {
    const severity = inferSeverity(alert.gasType, alert.value);
    if (filterSeverity !== 'all' && severity !== filterSeverity) return false;
    if (searchTerm && !alert.gasType.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const handleAcknowledge = async (alertId: string) => {
    if (!user) return;
    await acknowledgeAlert(alertId, user.uid);
  };

  const severityCounts = alertHistory.reduce((acc, alert) => {
    const s = inferSeverity(alert.gasType, alert.value);
    acc[s] = (acc[s] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-risk-medium" />
          Alert Management
        </h2>
        <p className="text-sm text-sentinel-300 mt-0.5">
          {alertHistory.length} total alerts • {filteredAlerts.filter(a => !a.acknowledged).length} unacknowledged
        </p>
      </div>

      {/* Active Alert */}
      {latestAlert?.active && (
        <AlertBanner
          type="critical"
          title={`⚡ LIVE ALERT: ${latestAlert.gasType}`}
          message={`Value: ${latestAlert.value} — Detected at ${latestAlert.timestamp}`}
        />
      )}

      {/* Severity Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {(['critical', 'high', 'medium', 'low', 'normal'] as const).map((sev) => (
          <button
            key={sev}
            onClick={() => setFilterSeverity(filterSeverity === sev ? 'all' : sev)}
            className={cn(
              "glass-card p-3 text-center transition-all",
              filterSeverity === sev && "ring-1",
            )}
            style={filterSeverity === sev ? {
              boxShadow: `0 0 0 1px ${SEVERITY_CONFIG[sev].color}40`,
              borderColor: SEVERITY_CONFIG[sev].color + '40',
            } : undefined}
          >
            <span className="text-xl font-bold font-mono" style={{ color: SEVERITY_CONFIG[sev].color }}>
              {severityCounts[sev] || 0}
            </span>
            <p className="text-[10px] uppercase tracking-wider text-sentinel-400 mt-0.5">
              {SEVERITY_CONFIG[sev].label}
            </p>
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sentinel-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-sentinel-800 border border-white/5
              text-sm text-sentinel-50 placeholder-sentinel-500
              focus:outline-none focus:border-accent-cyan/30"
            placeholder="Search by gas type..."
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sentinel-800 border border-white/5
          text-sm text-sentinel-300 hover:text-white hover:bg-sentinel-700 transition-colors">
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      {/* Alert List */}
      <div className="space-y-2">
        <AnimatePresence>
          {filteredAlerts.length === 0 ? (
            <div className="glass-card p-12 text-center">
              <CheckCircle className="w-12 h-12 text-accent-emerald/30 mx-auto mb-3" />
              <p className="text-sentinel-300">No alerts match your filters</p>
            </div>
          ) : (
            filteredAlerts.map((alert) => {
              const severity = inferSeverity(alert.gasType, alert.value);
              const config = SEVERITY_CONFIG[severity];
              return (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="glass-card p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3"
                >
                  {/* Severity Badge */}
                  <div
                    className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider flex-shrink-0"
                    style={{ color: config.color, background: config.bg }}
                  >
                    {config.label}
                  </div>

                  {/* Alert Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-sentinel-50">
                      {alert.gasType}
                      <span className="text-sentinel-400 font-normal ml-2">
                        Value: {alert.value}
                      </span>
                    </p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-sentinel-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {alert.timestamp || 'Unknown'}
                      </span>
                      {alert.acknowledged && (
                        <span className="text-xs text-accent-emerald flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" />
                          Acknowledged
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {!alert.acknowledged && alert.id && (
                      <button
                        onClick={() => handleAcknowledge(alert.id!)}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium
                          bg-accent-emerald/10 text-accent-emerald border border-accent-emerald/20
                          hover:bg-accent-emerald/20 transition-colors"
                      >
                        <CheckCircle className="w-3.5 h-3.5 inline mr-1" />
                        Acknowledge
                      </button>
                    )}
                    <button className="p-1.5 rounded-lg text-sentinel-400 hover:text-white hover:bg-white/5">
                      <MessageSquare className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
