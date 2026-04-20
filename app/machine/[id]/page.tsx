'use client';

import { useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getMachineById, getMachinesByType, type Machine } from '@/lib/types';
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
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import {
  ArrowLeft,
  ChevronDown,
  Cpu,
  Zap,
  AlertTriangle,
  Shield,
  Activity,
  Thermometer,
  Gauge,
  Radio,
  Brain,
  Lightbulb,
  TrendingDown,
  AlertCircle,
  CheckCircle,
  Clock,
  Target,
} from 'lucide-react';

/* ───────── helpers ───────── */

const machineIcons: Record<string, React.ReactNode> = {
  'CNC Machine': <Cpu className="w-5 h-5" />,
  Pump: <Zap className="w-5 h-5" />,
  Compressor: <Gauge className="w-5 h-5" />,
  'Robotic Arm': <Shield className="w-5 h-5" />,
};

const generateTimeSeries = (base: number, points = 24) =>
  Array.from({ length: points }, (_, i) => ({
    time: `${i}h`,
    value: +(base + Math.sin(i / 3) * (base * 0.15) + (Math.random() - 0.5) * (base * 0.08)).toFixed(1),
  }));

const generateRiskTrend = (riskScore: number) =>
  Array.from({ length: 14 }, (_, i) => ({
    day: `Day ${i + 1}`,
    risk: +(riskScore * 0.6 + Math.sin(i / 2) * 12 + Math.random() * 10).toFixed(1),
    threshold: 70,
  }));

/* ───────── MAIN COMPONENT ───────── */

export default function MachineDetailPage() {
  const params = useParams();
  const router = useRouter();
  const machineId = params.id as string;

  const machine = getMachineById(machineId);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'ai-insights'>('dashboard');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Memoize sensor data so it doesn't regenerate on every render
  const sensorData = useMemo(() => {
    if (!machine) return null;
    return {
      temperature: generateTimeSeries(machine.temperature || 50),
      vibration: generateTimeSeries(machine.vibration || 3),
      rpm: generateTimeSeries(machine.rpm || 2000),
      pressure: generateTimeSeries(machine.pressure || 80),
      riskTrend: generateRiskTrend(machine.riskScore),
    };
  }, [machine?.id]);

  if (!machine) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-white dark:from-slate-900 dark:to-slate-800">
        <div className="text-center animate-card-enter">
          <div className="w-20 h-20 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mx-auto mb-5">
            <AlertTriangle className="w-10 h-10 text-blue-400" />
          </div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Machine Not Found</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
            The machine ID &ldquo;{machineId}&rdquo; does not exist in the system.
          </p>
          <Link
            href="/machines"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-500 text-white text-sm font-semibold hover:bg-blue-600 transition-colors shadow-md"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Machines
          </Link>
        </div>
      </div>
    );
  }

  const siblings = getMachinesByType(machine.name);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/80 via-white to-blue-50/40 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* ── HEADER ── */}
      <header className="sticky top-0 z-30 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-blue-100 dark:border-slate-700/60">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Left: back + machine info */}
          <div className="flex items-center gap-4">
            <Link
              href="/machines"
              className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-blue-600 hover:bg-blue-100 dark:hover:bg-slate-700 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>

            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white shadow-md">
              {machineIcons[machine.name]}
            </div>

            <div>
              <h1 className="text-lg font-bold text-slate-800 dark:text-white leading-tight">
                {machine.name}
              </h1>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
                ID: {machine.id}
              </p>
            </div>

            <StatusBadge status={machine.status} />
          </div>

          {/* Right: machine selector dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700 hover:border-blue-300 dark:hover:border-slate-500 transition-all text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              <span className="text-blue-500">
                {machineIcons[machine.name]}
              </span>
              {machine.id}
              <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 py-2 bg-white dark:bg-slate-800 rounded-xl border border-blue-100 dark:border-slate-700 shadow-xl z-50 animate-slide-in">
                <p className="px-4 py-1.5 text-[10px] uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500">
                  {machine.name}s
                </p>
                {siblings.map((sib) => (
                  <button
                    key={sib.id}
                    onClick={() => {
                      setDropdownOpen(false);
                      if (sib.id !== machine.id) router.push(`/machine/${sib.id}`);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors ${
                      sib.id === machine.id
                        ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-semibold'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span>{sib.id}</span>
                    <StatusBadge status={sib.status} />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ── TAB BAR ── */}
        <div className="max-w-7xl mx-auto px-6 flex gap-1">
          {(['dashboard', 'ai-insights'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-5 py-3 text-sm font-semibold transition-colors rounded-t-xl ${
                activeTab === tab
                  ? 'text-blue-600 dark:text-blue-400 bg-blue-50/60 dark:bg-slate-800/60'
                  : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
              }`}
            >
              {tab === 'dashboard' ? 'Dashboard' : 'AI Insights'}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
              )}
            </button>
          ))}
        </div>
      </header>

      {/* ── CONTENT ── */}
      {activeTab === 'dashboard' ? (
        <DashboardTab machine={machine} sensorData={sensorData!} />
      ) : (
        <AIInsightsTab machine={machine} />
      )}

      {/* Click-away for dropdown */}
      {dropdownOpen && (
        <div className="fixed inset-0 z-20" onClick={() => setDropdownOpen(false)} />
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   DASHBOARD TAB
   ═══════════════════════════════════════════════════ */

interface DashboardTabProps {
  machine: Machine;
  sensorData: {
    temperature: { time: string; value: number }[];
    vibration: { time: string; value: number }[];
    rpm: { time: string; value: number }[];
    pressure: { time: string; value: number }[];
    riskTrend: { day: string; risk: number; threshold: number }[];
  };
}

function DashboardTab({ machine, sensorData }: DashboardTabProps) {
  const confidence = Math.round(100 - machine.riskScore);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8 animate-fade-in">
      {/* ── Prediction Summary ── */}
      <section>
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4">
          Prediction Summary
        </h2>
        <div className="grid grid-cols-4 gap-4">
          {/* Status Card */}
          <div className="bg-white dark:bg-slate-800/80 rounded-2xl p-5 border border-blue-100 dark:border-slate-700/60 shadow-sm hover:shadow-md transition-shadow animate-card-enter" style={{ animationDelay: '0ms' }}>
            <div className="flex items-center gap-2.5 mb-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                machine.status === 'healthy' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-500' :
                machine.status === 'warning' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-500' :
                'bg-red-100 dark:bg-red-900/30 text-red-500'
              }`}>
                {machine.status === 'healthy' ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
              </div>
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Status</span>
            </div>
            <p className="text-xl font-bold text-slate-800 dark:text-white">
              {machine.status === 'healthy' ? 'No Failure' : 'Failure Risk'}
            </p>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">Current prediction</p>
          </div>

          {/* Risk Score Card */}
          <div className="bg-white dark:bg-slate-800/80 rounded-2xl p-5 border border-blue-100 dark:border-slate-700/60 shadow-sm hover:shadow-md transition-shadow animate-card-enter" style={{ animationDelay: '80ms' }}>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-500 flex items-center justify-center">
                <Target className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Risk Score</span>
            </div>
            <div className="flex items-end gap-3">
              <p className="text-3xl font-bold text-slate-800 dark:text-white animate-count-up">
                {machine.riskScore}%
              </p>
              {/* Mini circular indicator */}
              <div className="relative w-10 h-10 mb-0.5">
                <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="15" fill="none" stroke="currentColor" strokeWidth="3" className="text-slate-100 dark:text-slate-700" />
                  <circle
                    cx="18" cy="18" r="15" fill="none" strokeWidth="3"
                    strokeDasharray={`${machine.riskScore} ${100 - machine.riskScore}`}
                    strokeLinecap="round"
                    className={`${machine.riskScore > 70 ? 'text-red-500' : machine.riskScore > 40 ? 'text-amber-500' : 'text-emerald-500'} animate-fill-progress`}
                    stroke="currentColor"
                  />
                </svg>
              </div>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-1.5 mt-3">
              <div
                className={`h-full rounded-full animate-fill-progress ${
                  machine.riskScore > 70 ? 'bg-red-500' : machine.riskScore > 40 ? 'bg-amber-500' : 'bg-emerald-500'
                }`}
                style={{ width: `${machine.riskScore}%` }}
              />
            </div>
          </div>

          {/* Confidence Card */}
          <div className="bg-white dark:bg-slate-800/80 rounded-2xl p-5 border border-blue-100 dark:border-slate-700/60 shadow-sm hover:shadow-md transition-shadow animate-card-enter" style={{ animationDelay: '160ms' }}>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-violet-100 dark:bg-violet-900/30 text-violet-500 flex items-center justify-center">
                <Brain className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Confidence</span>
            </div>
            <p className="text-3xl font-bold text-slate-800 dark:text-white animate-count-up">
              {confidence}%
            </p>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">Prediction accuracy</p>
          </div>

          {/* RUL Card */}
          <div className="bg-white dark:bg-slate-800/80 rounded-2xl p-5 border border-blue-100 dark:border-slate-700/60 shadow-sm hover:shadow-md transition-shadow animate-card-enter" style={{ animationDelay: '240ms' }}>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-cyan-100 dark:bg-cyan-900/30 text-cyan-500 flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">RUL</span>
            </div>
            <p className="text-3xl font-bold text-slate-800 dark:text-white animate-count-up">
              {machine.rul}
              <span className="text-sm font-medium text-slate-400 ml-1">days</span>
            </p>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">Remaining useful life</p>
          </div>
        </div>
      </section>

      {/* ── Failure Risk Trend ── */}
      <section className="animate-card-enter" style={{ animationDelay: '300ms' }}>
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4">
          Failure Risk Trend
        </h2>
        <div className="bg-white dark:bg-slate-800/80 rounded-2xl p-6 border border-blue-100 dark:border-slate-700/60 shadow-sm">
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={sensorData.riskTrend}>
              <defs>
                <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
              <XAxis dataKey="day" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', fontSize: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
              />
              <Area type="monotone" dataKey="risk" stroke="#3b82f6" strokeWidth={2.5} fill="url(#riskGrad)" dot={false} />
              <ReferenceLine y={70} stroke="#ef4444" strokeDasharray="6 4" strokeWidth={1.5} label={{ value: 'Threshold', position: 'right', fill: '#ef4444', fontSize: 11 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* ── Sensor Data ── */}
      <section className="animate-card-enter" style={{ animationDelay: '380ms' }}>
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4">
          Sensor Readings
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <SensorChart title="Temperature" data={sensorData.temperature} color="#f97316" icon={<Thermometer className="w-4 h-4" />} unit="°C" />
          <SensorChart title="Vibration"   data={sensorData.vibration}   color="#6366f1" icon={<Activity className="w-4 h-4" />}      unit="mm/s" />
          <SensorChart title="RPM"         data={sensorData.rpm}         color="#8b5cf6" icon={<Radio className="w-4 h-4" />}          unit="rpm" />
          <SensorChart title="Pressure"    data={sensorData.pressure}    color="#06b6d4" icon={<Gauge className="w-4 h-4" />}          unit="psi" />
        </div>
      </section>

      {/* ── AI Analysis ── */}
      <section className="animate-card-enter" style={{ animationDelay: '460ms' }}>
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4">
          AI Analysis
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {/* Root Cause */}
          <div className="bg-white dark:bg-slate-800/80 rounded-2xl p-6 border border-blue-100 dark:border-slate-700/60 shadow-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-500 flex items-center justify-center">
                <Brain className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">Root Cause</h3>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {machine.status === 'critical'
                ? 'Excessive vibration detected in bearing assembly. Lubricant degradation and potential shaft misalignment identified. Immediate attention recommended before cascade failure occurs.'
                : machine.status === 'warning'
                  ? 'Elevated temperature patterns suggest increased friction in rotary components. Early-stage thermal stress detected in housing unit. Monitoring frequency should be increased.'
                  : 'All operational parameters are within nominal range. The machine is performing at optimal capacity with no anomalies detected in recent sensor data.'}
            </p>
          </div>

          {/* AI Recommendations */}
          <div className="bg-white dark:bg-slate-800/80 rounded-2xl p-6 border border-blue-100 dark:border-slate-700/60 shadow-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-500 flex items-center justify-center">
                <Lightbulb className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">Recommendations</h3>
            </div>
            <ul className="space-y-2.5">
              {(machine.status === 'critical'
                ? [
                    'Schedule immediate maintenance shutdown',
                    'Replace worn bearings and seals',
                    'Increase monitoring to every 15 minutes',
                    'Inspect adjacent machines for vibration transfer',
                  ]
                : machine.status === 'warning'
                  ? [
                      'Schedule preventive maintenance within 48h',
                      'Clean and inspect cooling system',
                      'Check and replenish lubrication levels',
                      'Run full diagnostic cycle next shift',
                    ]
                  : [
                      'Continue standard monitoring schedule',
                      'Next maintenance window in 30 days',
                      'No immediate action required',
                      'Efficiency at target performance level',
                    ]
              ).map((rec, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-500 dark:text-slate-400">
                  <span className="w-5 h-5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-500 flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  {rec}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="h-8" />
    </div>
  );
}

/* ── Sensor Chart mini component ── */

function SensorChart({
  title,
  data,
  color,
  icon,
  unit,
}: {
  title: string;
  data: { time: string; value: number }[];
  color: string;
  icon: React.ReactNode;
  unit: string;
}) {
  const latest = data[data.length - 1]?.value ?? 0;

  return (
    <div className="bg-white dark:bg-slate-800/80 rounded-2xl p-5 border border-blue-100 dark:border-slate-700/60 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${color}18`, color }}>
            {icon}
          </div>
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{title}</span>
        </div>
        <span className="text-lg font-bold" style={{ color }}>
          {latest}
          <span className="text-xs font-medium text-slate-400 ml-0.5">{unit}</span>
        </span>
      </div>
      <ResponsiveContainer width="100%" height={140}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
          <XAxis dataKey="time" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} interval={3} />
          <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} width={35} />
          <Tooltip
            contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '10px', fontSize: '11px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
          />
          <Line type="monotone" dataKey="value" stroke={color} strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   AI INSIGHTS TAB
   ═══════════════════════════════════════════════════ */

function AIInsightsTab({ machine }: { machine: Machine }) {
  const insights =
    machine.status === 'critical'
      ? [
          {
            icon: AlertCircle,
            title: 'Critical Anomaly Detected',
            description: 'Unusual vibration patterns detected in the bearing assembly. Frequency increased by 45% in the last 6 hours (0.25 days).',
            severity: 'critical' as const,
          },
          {
            icon: TrendingDown,
            title: 'Efficiency Drop',
            description: `Machine efficiency has declined from 88% to ${machine.efficiency}% due to increased friction and wear.`,
            severity: 'critical' as const,
          },
          {
            icon: Zap,
            title: 'Unusual Power Consumption',
            description: 'Power draw increased by 23%, indicating mechanical resistance or misalignment.',
            severity: 'warning' as const,
          },
          {
            icon: Activity,
            title: 'Thermal Stress Warning',
            description: `Temperature readings at ${machine.temperature}°C exceed recommended operating range. Cooling system may be compromised.`,
            severity: 'critical' as const,
          },
        ]
      : machine.status === 'warning'
        ? [
            {
              icon: TrendingDown,
              title: 'Efficiency Trending Down',
              description: `Steady decline in operational efficiency over the past 2 days (48 hours). Current efficiency: ${machine.efficiency}%.`,
              severity: 'warning' as const,
            },
            {
              icon: Zap,
              title: 'Unusual Vibration Pattern',
              description: 'Vibration levels show irregular spikes that may indicate developing bearing issues.',
              severity: 'warning' as const,
            },
            {
              icon: Thermometer,
              title: 'Temperature Anomaly',
              description: `Operating temperature of ${machine.temperature}°C is slightly above normal. Monitor closely.`,
              severity: 'warning' as const,
            },
          ]
        : [
            {
              icon: CheckCircle,
              title: 'Optimal Operation',
              description: 'Machine is operating within normal parameters with stable performance metrics.',
              severity: 'healthy' as const,
            },
            {
              icon: Activity,
              title: 'Steady Performance',
              description: `All sensor readings nominal. Efficiency at ${machine.efficiency}% — above target threshold.`,
              severity: 'healthy' as const,
            },
          ];

  const severityColors = {
    healthy: { bg: 'bg-emerald-50 dark:bg-emerald-900/10', border: 'border-emerald-200 dark:border-emerald-800/40', icon: 'text-emerald-500', accent: 'bg-emerald-500' },
    warning: { bg: 'bg-amber-50 dark:bg-amber-900/10', border: 'border-amber-200 dark:border-amber-800/40', icon: 'text-amber-500', accent: 'bg-amber-500' },
    critical: { bg: 'bg-red-50 dark:bg-red-900/10', border: 'border-red-200 dark:border-red-800/40', icon: 'text-red-500', accent: 'bg-red-500' },
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col max-w-7xl mx-auto px-6 py-6 animate-fade-in overflow-hidden">
      {/* Insights grid */}
      <div className="grid grid-cols-2 gap-4 flex-shrink-0">
        {insights.map((insight, i) => {
          const Icon = insight.icon;
          const colors = severityColors[insight.severity];
          return (
            <div
              key={i}
              className={`${colors.bg} ${colors.border} border rounded-2xl p-5 animate-card-enter relative overflow-hidden`}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Accent bar */}
              <div className={`absolute left-0 top-0 bottom-0 w-1 ${colors.accent} rounded-l-2xl`} />
              <div className="flex gap-4 pl-2">
                <div className={`flex-shrink-0 mt-0.5 ${colors.icon}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-sm text-slate-800 dark:text-white mb-1.5">{insight.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{insight.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Analysis */}
      <div className="mt-4 flex-1 min-h-0 bg-white dark:bg-slate-800/80 rounded-2xl border border-blue-100 dark:border-slate-700/60 shadow-sm p-6 flex flex-col overflow-hidden animate-card-enter" style={{ animationDelay: `${insights.length * 100}ms` }}>
        <div className="flex items-center gap-2.5 mb-4 flex-shrink-0">
          <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-500 flex items-center justify-center">
            <Brain className="w-4 h-4" />
          </div>
          <h2 className="text-sm font-bold text-slate-800 dark:text-white">Detailed Analysis</h2>
        </div>
        <div className="space-y-3 text-sm text-slate-500 dark:text-slate-400 leading-relaxed overflow-y-auto flex-1">
          <p>
            Based on real-time sensor data and historical patterns, our AI model has analyzed
            {` ${machine.name}`}&apos;s performance across 24 data points and generated the insights above.
          </p>
          <p>
            The machine&apos;s risk score of <strong className="text-slate-700 dark:text-slate-300">{machine.riskScore}%</strong> indicates a{' '}
            {machine.riskScore > 70
              ? 'high probability of failure within the next few days. Immediate intervention is strongly recommended.'
              : machine.riskScore > 40
                ? 'moderate risk that requires close attention. Preventive measures should be taken within the next maintenance window.'
                : 'low probability of failure in the near future. The machine is performing within expected operational parameters.'}
          </p>
          <p>
            Recommended maintenance window: within the next{' '}
            <strong className="text-slate-700 dark:text-slate-300">
              {(Math.max(24, 168 - machine.riskScore * 2) / 24).toFixed(1)} days
            </strong>
            {' '}to prevent potential unplanned downtime and maintain operational efficiency at target levels.
          </p>
        </div>
      </div>
    </div>
  );
}
