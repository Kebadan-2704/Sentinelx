import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3, TrendingUp, AlertTriangle, Clock, Shield, Brain
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, RadarChart,
  PolarGrid, PolarAngleAxis, Radar
} from 'recharts';
import StatCard from '@/components/ui/StatCard';
import { useTelemetryStore } from '@/stores/useTelemetryStore';

const COLORS = ['#ff2d55', '#ff6b35', '#ffaa00', '#f59e0b', '#30d158'];

export default function Analytics() {
  const { history, alertHistory, debugHistory } = useTelemetryStore();

  // Compute analytics from history
  const stats = useMemo(() => {
    if (!history.length) return null;
    const totalAlerts = alertHistory.length;
    const avgAqi = history.reduce((sum, h) => sum + (h.aqiScore || 0), 0) / history.length;
    const avgHr = history.filter(h => h.heartRate > 0).reduce((sum, h, _, arr) => sum + h.heartRate / arr.length, 0);
    const maxCO = Math.max(...history.map(h => h.CO || 0));
    const maxNO2 = Math.max(...history.map(h => h.NO2 || 0));
    const alertsPerDay = totalAlerts / Math.max(1, 7); // assume 7 day window
    const confidenceAvg = debugHistory.length > 0
      ? debugHistory.reduce((s, d) => s + (d.c_final || 0), 0) / debugHistory.length
      : 0;

    return { totalAlerts, avgAqi, avgHr, maxCO, maxNO2, alertsPerDay, confidenceAvg };
  }, [history, alertHistory, debugHistory]);

  // Alert frequency by type
  const alertsByType = useMemo(() => {
    const counts: Record<string, number> = {};
    alertHistory.forEach(a => {
      counts[a.gasType] = (counts[a.gasType] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [alertHistory]);

  // Hourly risk distribution
  const hourlyRisk = useMemo(() => {
    const buckets = Array.from({ length: 24 }, (_, i) => ({
      hour: `${i.toString().padStart(2, '0')}:00`,
      risk: 0,
      count: 0,
    }));
    history.forEach((entry) => {
      const ts = entry.timestamp;
      if (ts) {
        const hourMatch = ts.split(' ')[1]?.substring(0, 2);
        const h = parseInt(hourMatch || '0', 10);
        if (h >= 0 && h < 24) {
          buckets[h].risk += entry.aqiScore || 0;
          buckets[h].count += 1;
        }
      }
    });
    return buckets.map(b => ({
      ...b,
      risk: b.count > 0 ? Math.round(b.risk / b.count) : 0,
    }));
  }, [history]);

  // Radar data for multi-factor risk
  const radarData = useMemo(() => {
    if (!stats) return [];
    return [
      { metric: 'Air Quality', value: Math.min(100, stats.avgAqi / 5) },
      { metric: 'Gas Exposure', value: Math.min(100, (stats.maxCO / 15)) },
      { metric: 'Alert Rate', value: Math.min(100, stats.alertsPerDay * 20) },
      { metric: 'Confidence', value: (stats.confidenceAvg || 0.5) * 100 },
      { metric: 'Heart Health', value: stats.avgHr > 0 ? Math.min(100, Math.abs(stats.avgHr - 75) * 2) : 10 },
    ];
  }, [stats]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-accent-emerald" />
          Analytics
        </h2>
        <p className="text-sm text-sentinel-300 mt-0.5">
          Deep insights from {history.length} data points
        </p>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          label="Total Alerts"
          value={stats?.totalAlerts || 0}
          color="#ff2d55"
          icon={<AlertTriangle className="w-5 h-5 text-risk-critical" />}
        />
        <StatCard
          label="Avg AQI"
          value={stats?.avgAqi?.toFixed(0) || '—'}
          color="#00d4ff"
          icon={<Shield className="w-5 h-5 text-accent-cyan" />}
        />
        <StatCard
          label="Alerts / Day"
          value={stats?.alertsPerDay?.toFixed(1) || '—'}
          color="#ff6b35"
          icon={<TrendingUp className="w-5 h-5 text-risk-high" />}
        />
        <StatCard
          label="Avg Confidence"
          value={stats?.confidenceAvg ? `${(stats.confidenceAvg * 100).toFixed(0)}%` : '—'}
          color="#10b981"
          icon={<Brain className="w-5 h-5 text-accent-emerald" />}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Alert Frequency by Type */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-sentinel-100 mb-4">Alert Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={alertsByType.length > 0 ? alertsByType : [{ name: 'No Data', value: 1 }]}
                innerRadius={60}
                outerRadius={90}
                paddingAngle={3}
                dataKey="value"
              >
                {(alertsByType.length > 0 ? alertsByType : [{ name: 'No Data', value: 1 }]).map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: '#111118',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 12,
                  fontSize: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-3 mt-2 justify-center">
            {alertsByType.map((item, i) => (
              <span key={item.name} className="flex items-center gap-1.5 text-xs text-sentinel-300">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                {item.name}: {item.value}
              </span>
            ))}
          </div>
        </div>

        {/* Multi-Factor Risk Radar */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-sentinel-100 mb-4">Risk Profile</h3>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.06)" />
              <PolarAngleAxis
                dataKey="metric"
                tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }}
              />
              <Radar
                dataKey="value"
                stroke="#00d4ff"
                fill="#00d4ff"
                fillOpacity={0.15}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Hourly Risk Heatmap */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold text-sentinel-100 mb-4 flex items-center gap-2">
          <Clock className="w-4 h-4 text-accent-cyan" />
          Peak Hours Risk Map
        </h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={hourlyRisk} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis
              dataKey="hour"
              tick={{ fontSize: 9, fill: 'rgba(255,255,255,0.3)' }}
              tickLine={false}
              interval={2}
            />
            <YAxis
              tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.3)' }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                background: '#111118',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 12,
                fontSize: 12,
              }}
            />
            <Bar dataKey="risk" radius={[4, 4, 0, 0]}>
              {hourlyRisk.map((entry, i) => (
                <Cell
                  key={i}
                  fill={entry.risk > 150 ? '#ff2d55' : entry.risk > 100 ? '#ff6b35' : entry.risk > 50 ? '#ffaa00' : '#30d158'}
                  fillOpacity={0.7}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
