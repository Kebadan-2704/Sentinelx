import { useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine,
} from 'recharts';
import { cn } from '@/utils/helpers';

interface TrendChartProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any[];
  dataKey: string;
  color: string;
  title: string;
  unit?: string;
  threshold?: number;
  thresholdLabel?: string;
  height?: number;
  showGrid?: boolean;
  className?: string;
  gradientId?: string;
}

export default function TrendChart({
  data, dataKey, color, title, unit, threshold, thresholdLabel,
  height = 200, showGrid = true, className, gradientId,
}: TrendChartProps) {
  const gId = gradientId || `gradient-${dataKey}`;

  const formattedData = useMemo(() => {
    return data.map((entry, i) => ({
      ...entry,
      index: i,
      time: typeof entry.timestamp === 'string'
        ? (entry.timestamp as string).split(' ')[1]?.substring(0, 5) || `${i}`
        : `${i}`,
    }));
  }, [data]);

  const latestValue = formattedData.length > 0
    ? formattedData[formattedData.length - 1][dataKey]
    : 0;

  return (
    <div className={cn("glass-card p-4", className)}>
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-sentinel-100">{title}</h3>
          {unit && <p className="text-[10px] text-sentinel-400 uppercase tracking-wider">{unit}</p>}
        </div>
        <div className="text-right">
          <span className="text-lg font-bold font-mono" style={{ color }}>
            {typeof latestValue === 'number' ? latestValue.toFixed(1) : String(latestValue ?? 0)}
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={formattedData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id={gId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.3} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          {showGrid && (
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          )}
          <XAxis
            dataKey="time"
            stroke="rgba(255,255,255,0.15)"
            tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.3)' }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="rgba(255,255,255,0.15)"
            tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.3)' }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              background: '#111118',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 12,
              padding: '8px 12px',
              fontSize: 12,
            }}
            labelStyle={{ color: 'rgba(255,255,255,0.5)' }}
          />
          {threshold && (
            <ReferenceLine
              y={threshold}
              stroke="#ff2d55"
              strokeDasharray="4 4"
              strokeWidth={1}
              label={{
                value: thresholdLabel || 'Threshold',
                position: 'insideTopRight',
                fill: '#ff2d55',
                fontSize: 10,
              }}
            />
          )}
          <Area
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={2}
            fill={`url(#${gId})`}
            dot={false}
            animationDuration={300}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
