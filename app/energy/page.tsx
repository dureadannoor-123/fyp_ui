'use client';

import { useEffect, useState } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { DUMMY_MACHINES } from '@/lib/types';
import { getChartColors } from '@/lib/chartTheme';

export default function EnergyAnalytics() {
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
  // Energy trend data
  const energyTrendData = Array.from({ length: 24 }).map((_, i) => ({
    time: `${i}:00`,
    usage: 450 + Math.sin(i / 4) * 150 + Math.random() * 50,
  }));

  // Machine comparison data
  const machineComparisonData = DUMMY_MACHINES.map((machine) => ({
    id: machine.id,
    name: machine.name,
    energy: 300 + machine.efficiency * 3 + Math.random() * 100,
    cost: 50 + machine.efficiency * 2,
  }));

  const totalEnergy = machineComparisonData.reduce((sum, m) => sum + m.energy, 0);
  const avgPerMachine = (totalEnergy / machineComparisonData.length).toFixed(2);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-blue-50 to-background dark:from-slate-900 dark:to-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-1">Energy Analytics</h1>
          <p className="text-sm text-muted-foreground">
            Monitor energy consumption and optimize efficiency
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-3">
          {/* Total Energy Card */}
          <div className="glass-card p-4 relative overflow-hidden group transition-all duration-300 ease-out hover:shadow-lg hover:scale-105 cursor-pointer">
            {/* Watermark */}
            <img
              src='/watermark_img.png'
              alt=''
              className='absolute inset-0 w-full h-full object-cover opacity-15 dark:opacity-20 pointer-events-none z-0 group-hover:opacity-20 dark:group-hover:opacity-25 transition-opacity duration-300'
            />
            {/* Content */}
            <div className='relative z-10'>
              <h3 className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wider">
                Total Energy
              </h3>
              <p className="text-2xl font-bold text-foreground mb-0.5">
                {totalEnergy.toFixed(0)} <span className="text-xs font-medium">kWh</span>
              </p>
              <p className="text-xs text-muted-foreground">Last 24 hours</p>
            </div>
          </div>

          {/* Average per Machine Card */}
          <div className="glass-card p-4 relative overflow-hidden group transition-all duration-300 ease-out hover:shadow-lg hover:scale-105 cursor-pointer">
            {/* Watermark */}
            <img
              src='/watermark_img.png'
              alt=''
              className='absolute inset-0 w-full h-full object-cover opacity-15 dark:opacity-20 pointer-events-none z-0 group-hover:opacity-20 dark:group-hover:opacity-25 transition-opacity duration-300'
            />
            {/* Content */}
            <div className='relative z-10'>
              <h3 className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wider">
                Average per Machine
              </h3>
              <p className="text-2xl font-bold text-foreground mb-0.5">{avgPerMachine} <span className="text-xs font-medium">kWh</span></p>
              <p className="text-xs text-muted-foreground">Per unit</p>
            </div>
          </div>

          {/* Monthly Cost Card */}
          <div className="glass-card p-4 relative overflow-hidden group transition-all duration-300 ease-out hover:shadow-lg hover:scale-105 cursor-pointer">
            {/* Watermark */}
            <img
              src='/watermark_img.png'
              alt=''
              className='absolute inset-0 w-full h-full object-cover opacity-15 dark:opacity-20 pointer-events-none z-0 group-hover:opacity-20 dark:group-hover:opacity-25 transition-opacity duration-300'
            />
            {/* Content */}
            <div className='relative z-10'>
              <h3 className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wider">
                Monthly Cost
              </h3>
              <p className="text-2xl font-bold text-foreground mb-0.5">
                ${(machineComparisonData.reduce((sum, m) => sum + m.cost, 0) * 30).toFixed(0)}
              </p>
              <p className="text-xs text-muted-foreground">Projection</p>
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* Energy Trend Chart */}
          <div className="glass-card p-4">
            <h2 className="text-sm font-bold text-foreground mb-3">Energy Consumption Trend</h2>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={energyTrendData}>
                <defs>
                  <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={colors.gridStroke} />
                <XAxis dataKey="time" stroke={colors.axisStroke} fontSize={12} />
                <YAxis stroke={colors.axisStroke} fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: colors.tooltipBg, color: colors.tooltipText, border: 'none', borderRadius: '8px' }} />
                <Line
                  type="monotone"
                  dataKey="usage"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={true}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Machine Comparison Chart */}
          <div className="glass-card p-4">
            <h2 className="text-sm font-bold text-foreground mb-3">Energy per Machine</h2>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={machineComparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke={colors.gridStroke} />
                <XAxis dataKey="name" stroke={colors.axisStroke} fontSize={12} />
                <YAxis stroke={colors.axisStroke} fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: colors.tooltipBg, color: colors.tooltipText, border: 'none', borderRadius: '8px' }} />
                <Legend wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }} />
                <Bar dataKey="energy" fill="#3b82f6" name="Energy (kWh)" />
                <Bar dataKey="cost" fill="#06b6d4" name="Cost ($)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Machine Details Table */}
        <div className="glass-card p-4">
          <h2 className="text-sm font-bold text-foreground mb-3">Machine Details</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 px-3 font-semibold text-foreground">
                    Machine
                  </th>
                  <th className="text-left py-2 px-3 font-semibold text-muted-foreground">
                    Machine ID
                  </th>
                  <th className="text-right py-2 px-3 font-semibold text-foreground">
                    Energy (kWh)
                  </th>
                  <th className="text-right py-2 px-3 font-semibold text-foreground">
                    Cost
                  </th>
                  <th className="text-right py-2 px-3 font-semibold text-foreground">
                    Efficiency
                  </th>
                </tr>
              </thead>
              <tbody>
                {machineComparisonData.map((machine, index) => (
                  <tr
                    key={index}
                    className="border-b border-border/50 hover:bg-muted/50 transition-colors"
                  >
                    <td className="py-2 px-3 text-foreground font-medium">{machine.name}</td>
                    <td className="py-2 px-3 text-muted-foreground">{machine.id}</td>
                    <td className="py-2 px-3 text-right text-foreground">
                      {machine.energy.toFixed(2)}
                    </td>
                    <td className="py-2 px-3 text-right text-foreground">
                      ${machine.cost.toFixed(2)}
                    </td>
                    <td className="py-2 px-3 text-right">
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                        {DUMMY_MACHINES[index].efficiency}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
