import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot,
} from "recharts";
import type { ChartDataPoint } from "@shared/schema";

interface StockChartProps {
  data: ChartDataPoint[];
  title?: string;
  animate?: boolean;
}

export function StockChart({ data, title, animate = true }: StockChartProps) {
  const [animatedData, setAnimatedData] = useState<ChartDataPoint[]>([]);

  useEffect(() => {
    if (animate) {
      setAnimatedData([]);
      const timer = setTimeout(() => {
        data.forEach((point, index) => {
          setTimeout(() => {
            setAnimatedData(prev => [...prev, point]);
          }, index * 100);
        });
      }, 300);
      return () => clearTimeout(timer);
    } else {
      setAnimatedData(data);
    }
  }, [data, animate]);

  const displayData = animate ? animatedData : data;

  const getPointColor = (value: number, index: number) => {
    if (index === 0) return "hsl(var(--chart-1))";
    const prevValue = data[index - 1]?.value || value;
    return value >= prevValue ? "#22c55e" : "#ef4444";
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload as ChartDataPoint;
      return (
        <div className="bg-card/95 backdrop-blur-md border border-purple-500/30 rounded-lg p-4 shadow-xl">
          <p className="text-sm text-muted-foreground">
            {data.year}년 {data.month}
          </p>
          <p className="text-xl font-mono font-bold text-foreground">
            {data.value.toFixed(2)}
          </p>
          {data.event && (
            <p className="text-sm text-purple-400 mt-1 font-medium">
              {data.event}
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  const eventsData = data.filter(d => d.event);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-card/50 backdrop-blur-md border border-purple-500/20 rounded-xl p-4 md:p-6"
      data-testid="chart-stock"
    >
      {title && (
        <h4 className="text-lg font-semibold mb-4 text-foreground">{title}</h4>
      )}
      <div className="h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={displayData}
            margin={{ top: 10, right: 10, left: 0, bottom: 10 }}
          >
            <defs>
              <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="50%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="hsl(var(--border))" 
              opacity={0.3}
            />
            <XAxis
              dataKey="year"
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => value.toFixed(0)}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="value"
              stroke="url(#lineGradient)"
              strokeWidth={3}
              dot={false}
              filter="url(#glow)"
              animationDuration={animate ? 1500 : 0}
            />
            {eventsData.map((event, index) => (
              <ReferenceDot
                key={index}
                x={event.year}
                y={event.value}
                r={6}
                fill="#a855f7"
                stroke="#ffffff"
                strokeWidth={2}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {eventsData.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {eventsData.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-lg px-3 py-1.5"
            >
              <div className="w-2 h-2 rounded-full bg-purple-500" />
              <span className="text-xs md:text-sm text-foreground">
                {event.year}: {event.event}
              </span>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
