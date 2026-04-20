'use client';

import { useEffect, useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { getChartColors } from '@/lib/chartTheme';
import { Shield, AlertTriangle, Check } from 'lucide-react';

export default function Cybersecurity() {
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
  const securityStatus = [
    { name: 'Secure', value: 85, color: '#10b981' },
    { name: 'Suspicious', value: 10, color: '#f59e0b' },
    { name: 'Threat', value: 5, color: '#ef4444' },
  ];

  const packetData = [
    { time: '00:00', packets: 1200, threats: 5 },
    { time: '04:00', packets: 1400, threats: 8 },
    { time: '08:00', packets: 1800, threats: 3 },
    { time: '12:00', packets: 2100, threats: 12 },
    { time: '16:00', packets: 1900, threats: 6 },
    { time: '20:00', packets: 1500, threats: 9 },
  ];

  const threats = [
    {
      id: 1,
      type: 'Unauthorized Access Attempt',
      severity: 'critical',
      timestamp: '2024-01-20 14:32',
      source: '192.168.1.105',
      action: 'Blocked',
    },
    {
      id: 2,
      type: 'Unusual Data Transfer',
      severity: 'warning',
      timestamp: '2024-01-20 12:15',
      source: '10.0.0.42',
      action: 'Monitored',
    },
    {
      id: 3,
      type: 'Port Scanning Detected',
      severity: 'critical',
      timestamp: '2024-01-20 10:48',
      source: 'External',
      action: 'Blocked',
    },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-blue-50 to-background dark:from-slate-900 dark:to-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-1">
            Cybersecurity
          </h1>
          <p className="text-sm text-muted-foreground">
            Real-time threat detection and network security monitoring
          </p>
        </div>

        {/* Status Overview */}
        <div className="grid grid-cols-3 gap-3">
          <div className="glass-card p-4 border-l-4 border-emerald-500">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-semibold text-foreground">Secure</h3>
              <Check className="w-5 h-5 text-emerald-600" />
            </div>
            <p className="text-2xl font-bold text-emerald-600 mb-1">85%</p>
            <p className="text-xs text-muted-foreground">Normal operation</p>
          </div>

          <div className="glass-card p-4 border-l-4 border-amber-500">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-semibold text-foreground">Suspicious</h3>
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            </div>
            <p className="text-2xl font-bold text-amber-600 mb-1">10%</p>
            <p className="text-xs text-muted-foreground">Under investigation</p>
          </div>

          <div className="glass-card p-4 border-l-4 border-red-500">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-semibold text-foreground">Threat</h3>
              <Shield className="w-5 h-5 text-red-600" />
            </div>
            <p className="text-2xl font-bold text-red-600 mb-1">5%</p>
            <p className="text-xs text-muted-foreground">Blocked</p>
          </div>
        </div>

        {/* Main Charts Grid */}
        <div className="grid grid-cols-3 gap-4">
          {/* Pie Chart */}
          <div className="glass-card p-4 col-span-1">
            <h2 className="text-sm font-bold text-foreground mb-3">Status Distribution</h2>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={securityStatus}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {securityStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: colors.tooltipBg, color: colors.tooltipText, border: 'none', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Packet Logs Chart */}
          <div className="glass-card p-4 col-span-2">
            <h2 className="text-sm font-bold text-foreground mb-3">Network Activity</h2>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={packetData}>
                <CartesianGrid strokeDasharray="3 3" stroke={colors.gridStroke} />
                <XAxis dataKey="time" stroke={colors.axisStroke} />
                <YAxis stroke={colors.axisStroke} />
                <Tooltip contentStyle={{ backgroundColor: colors.tooltipBg, color: colors.tooltipText, border: 'none', borderRadius: '8px' }} />
                <Bar dataKey="packets" fill="#3b82f6" name="Packets" />
                <Bar dataKey="threats" fill="#ef4444" name="Threats" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Threat Detection */}
        <div className="glass-card p-4">
          <h2 className="text-sm font-bold text-foreground mb-3">Recent Threats</h2>
          <div className="space-y-3">
            {threats.map((threat) => (
              <div
                key={threat.id}
                className={`p-4 rounded-lg border-l-4 ${
                  threat.severity === 'critical'
                    ? 'bg-red-50 dark:bg-red-900/10 border-red-500'
                    : 'bg-amber-50 dark:bg-amber-900/10 border-amber-500'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {threat.type}
                    </h3>
                    <div className="space-y-1 text-xs text-muted-foreground">
                      <p>Source: {threat.source}</p>
                      <p>Time: {threat.timestamp}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span
                      className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                        threat.severity === 'critical'
                          ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
                          : 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      {threat.severity.toUpperCase()}
                    </span>
                    <p className="text-xs text-muted-foreground mt-2">{threat.action}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* XAI Explanation */}
        <div className="glass-card p-4">
          <h2 className="text-sm font-bold text-foreground mb-3">XAI Explanation</h2>
          <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
            <p>
              Our explainable AI system detected the unauthorized access attempt based on
              multiple factors:
            </p>
            <ul className="list-disc list-inside space-y-2 text-xs">
              <li>Unusual login time (outside standard operating hours)</li>
              <li>IP address not in whitelist</li>
              <li>Multiple failed authentication attempts</li>
              <li>Attempt to access restricted IoT resources</li>
              <li>Port scanning activity from same source</li>
            </ul>
            <p>
              Action: The threat was immediately blocked, and the source IP was added to the
              temporary blocklist. An alert was sent to the security team.
            </p>
          </div>
        </div>

        {/* AI Agent Status */}
        <div className="glass-card p-4 bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-foreground mb-1">
                AI Security Agent
              </h3>
              <p className="text-xs text-muted-foreground">
                Monitoring network for threats 24/7
              </p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 mb-2 justify-end">
                <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-medium text-emerald-600">Active</span>
              </div>
              <p className="text-xs text-muted-foreground">Last update: Just now</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
