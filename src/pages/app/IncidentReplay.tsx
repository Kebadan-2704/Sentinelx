import { useState, useMemo, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PlayCircle, Pause, Play, SkipBack, Clock, Rewind, FastForward } from 'lucide-react';
import TrendChart from '@/components/charts/TrendChart';
import { useTelemetryStore } from '@/stores/useTelemetryStore';

export default function IncidentReplay() {
  const { alertHistory, history } = useTelemetryStore();
  const [selectedAlertIdx, setSelectedAlertIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [cursor, setCursor] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const selectedAlert = alertHistory[selectedAlertIdx] || null;

  // Get data window around the selected alert (5 minutes before)
  const replayData = useMemo(() => {
    if (!selectedAlert || !history.length) return [];
    const alertEpoch = selectedAlert.epochTime || 0;
    const windowStart = alertEpoch - 300; // 5 minutes before
    const windowEnd = alertEpoch + 60; // 1 minute after
    return history.filter(h => {
      const e = h.epochTime || 0;
      return e >= windowStart && e <= windowEnd;
    });
  }, [selectedAlert, history]);

  const visibleData = replayData.slice(0, cursor + 1);

  // Playback logic
  useEffect(() => {
    if (playing && cursor < replayData.length - 1) {
      intervalRef.current = setInterval(() => {
        setCursor(prev => {
          if (prev >= replayData.length - 1) {
            setPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1000 / playbackSpeed);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [playing, playbackSpeed, replayData.length, cursor]);

  const handleAlertSelect = (idx: number) => {
    setSelectedAlertIdx(idx);
    setCursor(0);
    setPlaying(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <PlayCircle className="w-6 h-6 text-accent-violet" />
          Incident Replay
        </h2>
        <p className="text-sm text-sentinel-300 mt-0.5">
          Forensic analysis — replay sensor data before and during alert events
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Alert Selector */}
        <div className="lg:col-span-1 glass-card p-4 max-h-[600px] overflow-y-auto space-y-2">
          <h3 className="text-xs font-semibold text-sentinel-300 uppercase tracking-wider mb-3">
            Select Event
          </h3>
          {alertHistory.length === 0 ? (
            <p className="text-xs text-sentinel-500 text-center py-8">No alert events recorded</p>
          ) : (
            alertHistory.slice(0, 20).map((alert, idx) => (
              <button
                key={alert.id || idx}
                onClick={() => handleAlertSelect(idx)}
                className={`w-full text-left p-3 rounded-xl text-xs transition-all ${
                  selectedAlertIdx === idx
                    ? 'bg-accent-violet/10 border border-accent-violet/30 text-accent-violet'
                    : 'bg-sentinel-800/50 border border-white/3 text-sentinel-300 hover:bg-sentinel-700'
                }`}
              >
                <div className="font-semibold">{alert.gasType}</div>
                <div className="text-[10px] mt-0.5 opacity-70">
                  Val: {alert.value} • {alert.timestamp?.split(' ')[1] || '—'}
                </div>
              </button>
            ))
          )}
        </div>

        {/* Replay Viewer */}
        <div className="lg:col-span-3 space-y-4">
          {/* Playback Controls */}
          <div className="glass-card p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => { setCursor(0); setPlaying(false); }}
                  className="p-2 rounded-lg bg-sentinel-700 text-sentinel-300 hover:text-white transition-colors"
                >
                  <SkipBack className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setPlaying(!playing)}
                  className="p-2.5 rounded-xl bg-accent-violet/20 text-accent-violet hover:bg-accent-violet/30 transition-colors"
                >
                  {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                </button>
              </div>

              <div className="flex items-center gap-2">
                {[1, 2, 4].map(speed => (
                  <button
                    key={speed}
                    onClick={() => setPlaybackSpeed(speed)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all ${
                      playbackSpeed === speed
                        ? 'bg-accent-violet/20 text-accent-violet'
                        : 'text-sentinel-400 hover:text-white'
                    }`}
                  >
                    {speed}x
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs text-sentinel-400">
                <Clock className="w-3.5 h-3.5" />
                {cursor + 1} / {replayData.length} frames
              </div>
            </div>

            {/* Scrub Slider */}
            <input
              type="range"
              min={0}
              max={Math.max(0, replayData.length - 1)}
              value={cursor}
              onChange={(e) => { setCursor(parseInt(e.target.value)); setPlaying(false); }}
              className="w-full h-1.5 rounded-full appearance-none bg-sentinel-700 cursor-pointer
                [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
                [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent-violet
                [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(139,92,246,0.5)]"
            />
          </div>

          {/* Replay Charts */}
          {replayData.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TrendChart data={visibleData} dataKey="CO" color="#ff6b35" title="CO" height={160} />
              <TrendChart data={visibleData} dataKey="NO2" color="#ff2d55" title="NO₂" height={160} />
              <TrendChart data={visibleData} dataKey="heartRate" color="#f43f5e" title="Heart Rate" height={160} />
              <TrendChart data={visibleData} dataKey="spO2" color="#10b981" title="SpO₂" height={160} />
              <TrendChart data={visibleData} dataKey="accelMagnitude" color="#f59e0b" title="Motion" height={160} />
              <TrendChart data={visibleData} dataKey="aqiScore" color="#00d4ff" title="AQI Score" height={160} />
            </div>
          ) : (
            <div className="glass-card p-12 text-center">
              <PlayCircle className="w-12 h-12 text-sentinel-500 mx-auto mb-3" />
              <p className="text-sentinel-400 text-sm">Select an alert event to replay sensor data</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
