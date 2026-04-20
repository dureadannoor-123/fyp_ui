'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { DUMMY_MACHINES } from '@/lib/types';
import { getChartColors } from '@/lib/chartTheme';
import { StatusBadge } from '@/components/StatusBadge';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { ChevronDown, ArrowLeft } from 'lucide-react';

const generateSensorData = (baseValue: number) => {
  return Array.from({ length: 12 }).map((_, i) => ({
    time: `${i}h`,
    value: baseValue + Math.sin(i / 2) * 10 + Math.random() * 5,
  }));
};

export default function MachineDashboard({
  params,
}: {
  params: { id: string };
}) {
  const machine = DUMMY_MACHINES.find((m) => m.id === params.id);
  const [selectedMachine, setSelectedMachine] = useState(machine?.id);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Set initial dark mode state
    setIsDark(document.documentElement.classList.contains('dark'));
    
    // Listen for theme changes
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const colors = getChartColors(isDark);

  if (!machine) {
    return (
      <div className="p-8">
        <p className="text-muted-foreground">Machine not found</p>
      </div>
    );
  }

  const temperatureData = generateSensorData(machine.temperature || 50);
  const vibrationData = generateSensorData(machine.vibration || 3);
  const rpmData = generateSensorData(machine.rpm || 2000);
  const pressureData = generateSensorData(machine.pressure || 80);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-background dark:from-slate-900 dark:to-background">
      {/* Header */}
      <div className="sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-border z-10 p-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <Link href="/machines" className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{machine.name}</h1>
              <p className="text-sm text-muted-foreground">ID: {machine.id}</p>
            </div>
          </div>

          {/* Machine Dropdown */}
          <div className="relative">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg glass-card hover:bg-muted transition-colors">
              <span className="text-sm font-medium">{machine.name}</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Prediction Summary */}
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-foreground mb-2">Status</h3>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-3xl font-bold text-foreground mb-1">
                  {machine.status === 'healthy' ? 'No Failure' : 'Failure Risk'}
                </p>
                <p className="text-xs text-muted-foreground">Expected behavior</p>
              </div>
              <StatusBadge status={machine.status} />
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-foreground mb-2">Risk Score</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-3xl font-bold text-foreground">
                  {machine.riskScore}%
                </p>
                <div className="w-16 h-16 rounded-full border-4 border-primary flex items-center justify-center text-sm font-bold text-foreground">
                  {machine.riskScore}%
                </div>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className={`h-full rounded-full ${
                    machine.riskScore > 70
                      ? 'bg-red-500'
                      : machine.riskScore > 40
                        ? 'bg-amber-500'
                        : 'bg-emerald-500'
                  }`}
                  style={{ width: `${machine.riskScore}%` }}
                />
              </div>
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-foreground mb-2">Confidence</h3>
            <p className="text-3xl font-bold text-foreground">
              {Math.round(100 - machine.riskScore)}%
            </p>
            <p className="text-xs text-muted-foreground">Prediction accuracy</p>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-foreground mb-2">RUL</h3>
            <p className="text-3xl font-bold text-foreground">{machine.rul}</p>
            <p className="text-xs text-muted-foreground">Days remaining</p>
          </div>
        </div>

        {/* Failure Risk Chart */}
        <div className="glass-card p-6">
          <h3 className="text-sm font-semibold text-foreground mb-4">Failure Risk Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={generateSensorData(machine.riskScore)}>
              <defs>
                <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={colors.gridStroke} />
              <XAxis dataKey="time" stroke={colors.axisStroke} />
              <YAxis stroke={colors.axisStroke} />
              <Tooltip contentStyle={{ backgroundColor: colors.tooltipBg, color: colors.tooltipText, border: 'none', borderRadius: '8px' }} />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#ef4444"
                fillOpacity={1}
                fill="url(#colorRisk)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Sensor Data */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-foreground">Sensor Data</h2>

          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-foreground mb-4">Temperature</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={temperatureData}>
                <CartesianGrid strokeDasharray="3 3" stroke={colors.gridStroke} />
                <XAxis dataKey="time" stroke={colors.axisStroke} />
                <YAxis stroke={colors.axisStroke} />
                <Tooltip contentStyle={{ backgroundColor: colors.tooltipBg, color: colors.tooltipText, border: 'none', borderRadius: '8px' }} />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#f97316"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-foreground mb-4">Vibration</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={vibrationData}>
                <CartesianGrid strokeDasharray="3 3" stroke={colors.gridStroke} />
                <XAxis dataKey="time" stroke={colors.axisStroke} />
                <YAxis stroke={colors.axisStroke} />
                <Tooltip contentStyle={{ backgroundColor: colors.tooltipBg, color: colors.tooltipText, border: 'none', borderRadius: '8px' }} />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#6366f1"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-foreground mb-4">RPM</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={rpmData}>
                <CartesianGrid strokeDasharray="3 3" stroke={colors.gridStroke} />
                <XAxis dataKey="time" stroke={colors.axisStroke} />
                <YAxis stroke={colors.axisStroke} />
                <Tooltip contentStyle={{ backgroundColor: colors.tooltipBg, color: colors.tooltipText, border: 'none', borderRadius: '8px' }} />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-foreground mb-4">Pressure</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={pressureData}>
                <CartesianGrid strokeDasharray="3 3" stroke={colors.gridStroke} />
                <XAxis dataKey="time" stroke={colors.axisStroke} />
                <YAxis stroke={colors.axisStroke} />
                <Tooltip contentStyle={{ backgroundColor: colors.tooltipBg, color: colors.tooltipText, border: 'none', borderRadius: '8px' }} />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#06b6d4"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Analysis */}
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-foreground mb-3">
              Root Cause
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {machine.status === 'critical'
                ? 'Excessive vibration detected in bearing assembly. Lubricant degradation recommended.'
                : machine.status === 'warning'
                  ? 'Elevated temperature patterns suggest increased friction. Monitor closely.'
                  : 'System operating within normal parameters. No issues detected.'}
            </p>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-foreground mb-3">
              AI Recommendations
            </h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              {machine.status === 'critical'
                ? [
                    'Schedule immediate maintenance',
                    'Replace worn bearings',
                    'Increase monitoring frequency',
                  ]
                : machine.status === 'warning'
                  ? [
                      'Schedule preventive maintenance',
                      'Clean cooling system',
                      'Check lubrication levels',
                    ]
                  : [
                      'Continue regular monitoring',
                      'Maintain current schedule',
                      'No action required',
                    ]
              }
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
