'use client';

import Link from 'next/link';
import { DUMMY_MACHINES } from '@/lib/types';
import { ArrowLeft, AlertCircle, Zap, TrendingDown } from 'lucide-react';

export default function AIInsights({ params }: { params: { id: string } }) {
  const machine = DUMMY_MACHINES.find((m) => m.id === params.id);

  if (!machine) {
    return (
      <div className="p-8">
        <p className="text-muted-foreground">Machine not found</p>
      </div>
    );
  }

  const insights =
    machine.status === 'critical'
      ? [
          {
            icon: AlertCircle,
            title: 'Critical Anomaly Detected',
            description:
              'Unusual vibration patterns detected in the bearing assembly. Frequency increased by 45% in the last 6 hours.',
            severity: 'critical',
          },
          {
            icon: TrendingDown,
            title: 'Efficiency Drop',
            description:
              'Machine efficiency has declined from 88% to 62% due to increased friction and wear.',
            severity: 'critical',
          },
          {
            icon: Zap,
            title: 'Unusual Power Consumption',
            description:
              'Power draw increased by 23%, indicating mechanical resistance or misalignment.',
            severity: 'warning',
          },
        ]
      : machine.status === 'warning'
        ? [
            {
              icon: TrendingDown,
              title: 'Efficiency Trending Down',
              description:
                'Steady decline in operational efficiency over the past 48 hours. Current efficiency: 78%.',
              severity: 'warning',
            },
            {
              icon: Zap,
              title: 'Unusual Vibration Pattern',
              description:
                'Vibration levels show irregular spikes that may indicate developing issues.',
              severity: 'warning',
            },
          ]
        : [
            {
              icon: Zap,
              title: 'Optimal Operation',
              description: 'Machine is operating within normal parameters with stable performance.',
              severity: 'healthy',
            },
          ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-background dark:from-slate-900 dark:to-background p-8">
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="flex items-center gap-4 mb-6">
          <Link href={`/machine/${machine.id}/dashboard`} className="text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">AI Insights</h1>
            <p className="text-sm text-muted-foreground mt-1">{machine.name} (ID: {machine.id})</p>
          </div>
        </div>
      </div>

      {/* Insights Grid */}
      <div className="max-w-4xl mx-auto space-y-4">
        {insights.map((insight, index) => {
          const Icon = insight.icon;
          const severityColors = {
            healthy: 'border-emerald-500/20 bg-emerald-50 dark:bg-emerald-900/10',
            warning: 'border-amber-500/20 bg-amber-50 dark:bg-amber-900/10',
            critical: 'border-red-500/20 bg-red-50 dark:bg-red-900/10',
          };

          const iconColors = {
            healthy: 'text-emerald-600 dark:text-emerald-400',
            warning: 'text-amber-600 dark:text-amber-400',
            critical: 'text-red-600 dark:text-red-400',
          };

          return (
            <div
              key={index}
              className={`glass-card p-6 border-l-4 ${severityColors[insight.severity]}`}
            >
              <div className="flex gap-4">
                <div className={`flex-shrink-0 mt-1 ${iconColors[insight.severity]}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-2">
                    {insight.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {insight.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Analysis */}
      <div className="max-w-4xl mx-auto mt-8 glass-card p-8">
        <h2 className="text-xl font-bold text-foreground mb-4">Detailed Analysis</h2>
        <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
          <p>
            Based on real-time sensor data and historical patterns, our AI model has analyzed
            {` ${machine.name}`}&apos;s performance and generated the insights above.
          </p>
          <p>
            The machine&apos;s risk score of {machine.riskScore}% indicates a{' '}
            {machine.riskScore > 70
              ? 'high probability of failure within the next few days'
              : machine.riskScore > 40
                ? 'moderate risk that requires attention'
                : 'low probability of failure in the near future'}{' '}
            based on current trends.
          </p>
          <p>
            We recommend scheduling maintenance within the next {Math.max(24, 168 - machine.riskScore * 2)} hours
            to prevent potential downtime.
          </p>
        </div>
      </div>
    </div>
  );
}
