'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Layout8020 } from '@/components/Layout80-20';
import { ThemeToggle } from '@/components/ThemeToggle';
import { getRepresentativeMachines, DUMMY_MACHINES } from '@/lib/types';
import { BarChart3, Cpu, Zap, AlertTriangle, Shield, Lightbulb, Lock, Droplets } from 'lucide-react';
import { useMemo } from 'react';

export default function LandingDashboard() {
  // Machine descriptions and icons
  const machineData: Record<string, { icon: React.ReactNode; description: string }> = {
    'CNC Machine': { 
      icon: <Cpu className="w-4 h-4" />, 
      description: 'Precision cutting and shaping' 
    },
    'Pump': { 
      icon: <Droplets className="w-4 h-4" />, 
      description: 'Fluid movement control' 
    },
    'Compressor': { 
      icon: <Zap className="w-4 h-4" />, 
      description: 'Air pressurization system' 
    },
    'Robotic Arm': { 
      icon: <AlertTriangle className="w-4 h-4" />, 
      description: 'Automated assembly' 
    },
  };

  // Dynamic calendar logic with today's date
  const calendarData = useMemo(() => {
    const today = new Date();
    const currentDay = today.getDate();
    const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1).getDay();
    const monthName = today.toLocaleString('default', { month: 'short' });

    return { currentDay, daysInMonth, firstDayOfMonth, monthName };
  }, []);

  const featureCards = [
    { icon: <BarChart3 className="w-4 h-4" />, label: 'Real-time Monitoring' },
    { icon: <Cpu className="w-4 h-4" />, label: 'Predictive Maintenance' },
    { icon: <Lightbulb className="w-4 h-4" />, label: 'AI Insights' },
    { icon: <Lock className="w-4 h-4" />, label: 'Cybersecurity' },
  ];

  const leftContent = (
    <div className="h-full flex flex-col bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 overflow-hidden rounded-tr-3xl rounded-br-3xl">
      {/* Fixed content - no scroll */}
      <div className="flex-1 flex flex-col px-6 py-4 gap-4 overflow-hidden">
        
        {/* Welcome Section - Compact */}
        <div className="flex-shrink-0">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-0.5">Hello, Dashboard!</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">IoT StreamGuard system overview</p>
        </div>

        {/* Hero Section - Compact */}
        <div className="flex-shrink-0 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl overflow-visible relative shadow-lg h-32">
          <div className="flex items-center gap-4 h-full px-5">
            {/* Text content */}
            <div className="flex-1 flex flex-col justify-center">
              <h2 className="text-lg font-bold text-white mb-1 leading-tight">
                IoT StreamGuard
              </h2>
              <p className="text-xs text-white/90 line-clamp-2">
                Real-time monitoring for industrial devices
              </p>
            </div>
            
            {/* Illustration - Floating UP ONLY */}
            <div className="absolute bottom-0 right-6 w-72 h-52 flex-shrink-0">
              <Image
                src="/img_animated.jpg"
                alt="IoT Illustration"
                fill
                className="object-cover rounded-xl shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>

        {/* Features Grid - SINGLE ROW (1x4) */}
        <div className="flex-shrink-0 grid grid-cols-4 gap-2">
          {featureCards.map((card, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-800 p-3 rounded-xl shadow-sm hover:shadow-md hover:scale-102 transition-all duration-200 group cursor-pointer border border-blue-100 dark:border-slate-700"
            >
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-100 to-blue-100 dark:from-cyan-900 dark:to-blue-900 flex items-center justify-center text-cyan-600 dark:text-cyan-400 group-hover:scale-110 transition-transform flex-shrink-0">
                  {card.icon}
                </div>
                <h3 className="text-[10px] font-semibold text-slate-900 dark:text-white text-center leading-tight line-clamp-2">{card.label}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Calendar Widget - Compact */}
        <div className="flex-1 bg-white dark:bg-slate-800 rounded-xl shadow-md p-4 border border-blue-100 dark:border-slate-700 flex flex-col min-h-0">
          <h3 className="text-xs font-semibold text-slate-900 dark:text-white mb-3 uppercase tracking-wider flex-shrink-0">
            {calendarData.monthName} Calendar
          </h3>
          <div className="space-y-2 flex-1 flex flex-col min-h-0 overflow-hidden">
            {/* Weekday headers */}
            <div className="grid grid-cols-7 gap-1 flex-shrink-0">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day) => (
                <div key={day} className="text-center font-bold text-[8px] text-slate-500 dark:text-slate-400 py-1">
                  {day}
                </div>
              ))}
            </div>
            
            {/* Calendar days */}
            <div className="grid grid-cols-7 gap-1 flex-1 auto-rows-min">
              {/* Empty cells */}
              {Array.from({ length: calendarData.firstDayOfMonth }).map((_, i) => (
                <div key={`empty-${i}`} />
              ))}
              
              {/* Days */}
              {Array.from({ length: calendarData.daysInMonth }).map((_, i) => {
                const day = i + 1;
                const isToday = day === calendarData.currentDay;
                return (
                  <button
                    key={day}
                    className={`rounded text-[10px] font-semibold transition-all py-1 ${
                      isToday
                        ? 'bg-gradient-to-br from-cyan-400 to-blue-500 text-white shadow-sm'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-700'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );

  const rightContent = (
    <div className="h-full flex flex-col overflow-hidden bg-gradient-to-br from-white via-blue-50 to-cyan-50 dark:from-slate-800 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <div className="px-6 py-4 border-b border-blue-200 dark:border-slate-700 flex-shrink-0 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider">Active Machines</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">4 machine types online</p>
      </div>
      
      {/* Scrollable machine list */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {getRepresentativeMachines().map((machine) => {
          const machineInfo = machineData[machine.name];
          return (
            <Link
              key={machine.id}
              href={`/machine/${machine.id}`}
              className="group block bg-white dark:bg-slate-700 rounded-2xl p-4 shadow-sm hover:shadow-lg transition-all duration-300 border border-blue-100 dark:border-slate-600 hover:border-cyan-300 dark:hover:border-cyan-500 cursor-pointer"
            >
              {/* Machine header */}
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-100 to-blue-100 dark:from-cyan-900 dark:to-blue-900 flex items-center justify-center text-cyan-600 dark:text-cyan-400 group-hover:scale-110 transition-transform">
                  {machineInfo.icon}
                </div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  {machine.name}
                </h3>
              </div>
              
              {/* Description */}
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed ml-12">
                {machineInfo.description}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="relative">
      {/* Theme Toggle - Fixed Position */}
      <div className="fixed top-6 right-6 z-50">
        <ThemeToggle />
      </div>
      <Layout8020 left={leftContent} right={rightContent} rightWidth="22%" minHeight="h-screen" />
    </div>
  );
}
