'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Layout8020 } from '@/components/Layout80-20';
import { StatusBadge } from '@/components/StatusBadge';
import { getRepresentativeMachines, getMachinesByType, DUMMY_MACHINES } from '@/lib/types';
import { getChartColors } from '@/lib/chartTheme';
import { Cpu, Zap, Gauge, Shield } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function MachinesOverview() {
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
  const representativeMachines = getRepresentativeMachines();

  const machineIcons: Record<string, React.ReactNode> = {
    'CNC Machine': <Cpu className='w-5 h-5' />,
    'Pump': <Zap className='w-5 h-5' />,
    'Compressor': <Gauge className='w-5 h-5' />,
    'Robotic Arm': <Shield className='w-5 h-5' />,
  };

  const efficiencyData = representativeMachines.map((m) => ({
    name: m.name.split(' ')[0],
    value: m.efficiency,
  }));

  const statusCounts = {
    healthy: DUMMY_MACHINES.filter((m) => m.status === 'healthy').length,
    warning: DUMMY_MACHINES.filter((m) => m.status === 'warning').length,
    critical: DUMMY_MACHINES.filter((m) => m.status === 'critical').length,
  };

  const totalMachines = DUMMY_MACHINES.length;

  const leftContent = (
    <div className='h-full flex flex-col bg-gradient-to-b from-blue-50 to-background dark:from-slate-900 dark:to-background overflow-hidden'>
      {/* Top Section - 4 Summary Cards (70% height) */}
      <div className='h-[70%] flex flex-col px-5 py-4 overflow-hidden border-b border-blue-100 dark:border-slate-700'>
        <div className='grid grid-cols-2 gap-3 h-full'>
          {representativeMachines.map((machine) => {
            const siblingCount = getMachinesByType(machine.name).length;
            return (
              <Link
                key={machine.id}
                href={'/machine/' + machine.id}
                className='bg-white dark:bg-slate-800 p-3 rounded-xl shadow-sm hover:shadow-lg transition-all cursor-pointer border border-blue-100 dark:border-slate-700 group flex flex-col'
              >
                <div className='flex items-start justify-between mb-2'>
                  <div className='text-cyan-600 dark:text-cyan-400 group-hover:scale-110 transition-transform'>
                    {machineIcons[machine.name]}
                  </div>
                  <StatusBadge status={machine.status} />
                </div>
                <h3 className='text-xs font-semibold text-slate-900 dark:text-white mb-1 line-clamp-1'>
                  {machine.name}
                </h3>
                <p className='text-[10px] text-slate-500 dark:text-slate-400 mb-2 font-medium'>ID: {machine.id}</p>
                <div className='space-y-1 text-[10px] flex-1'>
                  <div className='flex justify-between'>
                    <span className='text-slate-600 dark:text-slate-400'>Units</span>
                    <span className='font-semibold text-slate-900 dark:text-white'>{siblingCount}</span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-slate-600 dark:text-slate-400'>Risk</span>
                    <span className='font-semibold text-slate-900 dark:text-white'>{machine.riskScore}%</span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-slate-600 dark:text-slate-400'>RUL</span>
                    <span className='font-semibold text-slate-900 dark:text-white'>{machine.rul}d</span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-slate-600 dark:text-slate-400'>Eff</span>
                    <span className='font-semibold text-slate-900 dark:text-white'>{machine.efficiency}%</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom Section - Efficiency Bar Chart */}
      <div className='h-[30%] flex flex-col px-5 py-4 overflow-hidden'>
        <h3 className='text-sm font-semibold text-slate-900 dark:text-white mb-2 flex-shrink-0'>
          Efficiency Comparison
        </h3>
        <div className='flex-1 min-h-0'>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={efficiencyData} margin={{ top: 10, right: 20, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={colors.gridStroke} />
              <XAxis dataKey="name" stroke={colors.axisStroke} fontSize={11} />
              <YAxis stroke={colors.axisStroke} fontSize={11} />
              <Tooltip formatter={(value) => `${value}%`} contentStyle={{ backgroundColor: colors.tooltipBg, color: colors.tooltipText, border: 'none', borderRadius: '8px', fontSize: '11px' }} />
              <Bar dataKey="value" fill="#3b82f6" name="Efficiency %" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const rightContent = (
    <div className='h-full flex flex-col overflow-hidden bg-gradient-to-br from-white via-blue-50 to-cyan-50 dark:from-slate-800 dark:via-slate-800 dark:to-slate-900'>
      <div className='h-full flex flex-col px-5 py-4 overflow-hidden'>
        
        {/* Status Summary - Clean Counts Only */}
        <div className='flex-shrink-0'>
          <h2 className='text-sm font-semibold text-slate-900 dark:text-white mb-2 uppercase tracking-wider'>System Status</h2>
          <p className='text-xs text-slate-500 dark:text-slate-400 mb-3'>{totalMachines} total machines</p>
          <div className='space-y-2'>
            <div className='flex items-center justify-between p-4 rounded-lg bg-white/60 dark:bg-slate-700/60 border border-emerald-200 dark:border-emerald-900/50'>
              <span className='text-xs font-semibold text-slate-600 dark:text-slate-400'>✓ Healthy</span>
              <span className='text-xl font-bold text-emerald-600 dark:text-emerald-400'>{statusCounts.healthy}</span>
            </div>
            <div className='flex items-center justify-between p-4 rounded-lg bg-white/60 dark:bg-slate-700/60 border border-amber-200 dark:border-amber-900/50'>
              <span className='text-xs font-semibold text-slate-600 dark:text-slate-400'>⚠ Warning</span>
              <span className='text-xl font-bold text-amber-600 dark:text-amber-400'>{statusCounts.warning}</span>
            </div>
            <div className='flex items-center justify-between p-4 rounded-lg bg-white/60 dark:bg-slate-700/60 border border-red-200 dark:border-red-900/50'>
              <span className='text-xs font-semibold text-slate-600 dark:text-slate-400'>🔴 Critical</span>
              <span className='text-xl font-bold text-red-600 dark:text-red-400'>{statusCounts.critical}</span>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className='flex-1 flex flex-col min-h-0 mt-6'>
          <h2 className='text-sm font-semibold text-slate-900 dark:text-white mb-3 uppercase tracking-wider flex-shrink-0'>Key Metrics</h2>
          <div className='flex-1 relative bg-white/60 dark:bg-slate-700/40 rounded-lg border border-blue-100 dark:border-slate-600 p-4 space-y-2 overflow-y-auto'>
            {/* Watermark Image */}
            <img
              src='/watermark_img.png'
              alt=''
              className='absolute inset-0 w-full h-full object-cover opacity-20 dark:opacity-25 pointer-events-none z-0'
            />
            {/* Content with higher z-index */}
            <div className='relative z-10 flex justify-between items-center'>
              <span className='text-xs text-slate-600 dark:text-slate-400'>Avg Efficiency</span>
              <span className='text-sm font-bold text-cyan-600 dark:text-cyan-400'>
                {(efficiencyData.reduce((sum, d) => sum + d.value, 0) / efficiencyData.length).toFixed(0)}%
              </span>
            </div>
            <div className='relative z-10 flex justify-between items-center'>
              <span className='text-xs text-slate-600 dark:text-slate-400'>In Service</span>
              <span className='text-sm font-bold text-blue-600 dark:text-blue-400'>{totalMachines}</span>
            </div>
            <div className='relative z-10 flex justify-between items-center'>
              <span className='text-xs text-slate-600 dark:text-slate-400'>At Risk</span>
              <span className='text-sm font-bold text-amber-600 dark:text-amber-400'>
                {statusCounts.warning + statusCounts.critical}
              </span>
            </div>
            <div className='relative z-10 flex justify-between items-center'>
              <span className='text-xs text-slate-600 dark:text-slate-400'>Success Rate</span>
              <span className='text-sm font-bold text-emerald-600 dark:text-emerald-400'>
                {totalMachines > 0 ? ((statusCounts.healthy / totalMachines) * 100).toFixed(0) : 0}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return <Layout8020 left={leftContent} right={rightContent} minHeight='h-screen' />;
}
