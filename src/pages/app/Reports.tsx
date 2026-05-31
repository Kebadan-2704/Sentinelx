import { motion } from 'framer-motion';
import { FileText, Download, Calendar, Shield, Activity, Cpu } from 'lucide-react';
import { useTelemetryStore } from '@/stores/useTelemetryStore';
import { generateCSV } from '@/services/reportService';

const REPORTS = [
  {
    title: 'Daily Safety Summary',
    description: 'Comprehensive overview of all sensor readings, alerts, and AQI trends for the past 24 hours.',
    icon: Calendar,
    color: '#00d4ff',
    formats: ['PDF', 'CSV'],
  },
  {
    title: 'Weekly Hazard Report',
    description: 'Aggregated hazard analysis including peak exposure times, alert frequency, and risk scoring.',
    icon: Shield,
    color: '#ff6b35',
    formats: ['PDF', 'CSV'],
  },
  {
    title: 'Incident Report',
    description: 'Detailed timeline of a specific alert event with sensor data replay and root cause analysis.',
    icon: Activity,
    color: '#ff2d55',
    formats: ['PDF'],
  },
  {
    title: 'Device Health Report',
    description: 'Hardware diagnostics including uptime, memory usage, WiFi stability, and sensor calibration status.',
    icon: Cpu,
    color: '#8b5cf6',
    formats: ['PDF', 'CSV'],
  },
  {
    title: 'Exposure Report',
    description: 'Cumulative gas exposure data per worker/shift with toxic load calculations and regulatory compliance check.',
    icon: FileText,
    color: '#10b981',
    formats: ['PDF', 'CSV'],
  },
];

export default function Reports() {
  const { history, alertHistory } = useTelemetryStore();

  const handleDownload = (type: string, format: string) => {
    if (format === 'PDF') {
      alert('PDF generation requires a Cloud Function (Puppeteer/PDFKit) deployment in production.');
      return;
    }

    // CSV Generation logic
    if (type.includes('Daily')) {
      generateCSV(history, 'SentinelX_Daily_Summary');
    } else if (type.includes('Hazard') || type.includes('Incident')) {
      generateCSV(alertHistory, 'SentinelX_Alerts_Log');
    } else if (type.includes('Device')) {
      const deviceLogs = history.map(h => ({
        timestamp: h.timestamp,
        epochTime: h.epochTime,
        deviceMillis: h.deviceMillis,
        freeHeap: (h as any).freeHeap || 'N/A' // Fallback for demo
      }));
      generateCSV(deviceLogs, 'SentinelX_Device_Health');
    } else if (type.includes('Exposure')) {
       const exposureData = history.map(h => ({
        timestamp: h.timestamp,
        CO: h.CO,
        NO2: h.NO2,
        VOC: h.VOC,
        ETH: h.ETH,
        aqiScore: h.aqiScore
      }));
      generateCSV(exposureData, 'SentinelX_Exposure_Log');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <FileText className="w-6 h-6 text-accent-cyan" />
          Reports
        </h2>
        <p className="text-sm text-sentinel-300 mt-0.5">
          Generate and export safety compliance reports
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {REPORTS.map(({ title, description, icon: Icon, color, formats }) => (
          <motion.div
            key={title}
            whileHover={{ y: -2 }}
            className="glass-card p-5 group"
          >
            <div className="flex items-start gap-4">
              <div
                className="p-3 rounded-xl flex-shrink-0"
                style={{ background: `${color}15` }}
              >
                <Icon className="w-6 h-6" style={{ color }} />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-sentinel-50">{title}</h3>
                <p className="text-xs text-sentinel-400 mt-1 leading-relaxed">{description}</p>
                <div className="flex items-center gap-2 mt-3">
                  {formats.map((fmt) => (
                    <button
                      key={fmt}
                      onClick={() => handleDownload(title, fmt)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                        bg-sentinel-800 border border-white/5 text-sentinel-300
                        hover:text-white hover:bg-sentinel-700 transition-colors"
                    >
                      <Download className="w-3 h-3" />
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Scheduled Reports */}
      <div className="glass-card p-6 border border-dashed border-white/10 text-center">
        <Calendar className="w-10 h-10 text-sentinel-500 mx-auto mb-3" />
        <h3 className="text-sm font-semibold text-sentinel-300">Scheduled Reports</h3>
        <p className="text-xs text-sentinel-500 mt-1 max-w-md mx-auto">
          Configure automated report delivery via email. Available in SentinelX Professional and Enterprise plans.
        </p>
        <button className="mt-4 px-4 py-2 rounded-xl bg-accent-cyan/10 text-accent-cyan text-xs font-medium border border-accent-cyan/20 hover:bg-accent-cyan/20 transition-colors">
          Configure Schedule
        </button>
      </div>
    </motion.div>
  );
}
