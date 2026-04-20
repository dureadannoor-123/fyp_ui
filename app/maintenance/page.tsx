'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Layout8020 } from '@/components/Layout80-20';
import { DUMMY_MACHINES } from '@/lib/types';
import { Wrench, AlertTriangle, Clock } from 'lucide-react';

export default function Maintenance() {
  // Find first critical/warning machine, otherwise first machine
  const defaultMachine = DUMMY_MACHINES.find((m) => m.status === 'critical') || 
                        DUMMY_MACHINES.find((m) => m.status === 'warning') || 
                        DUMMY_MACHINES[0];
  
  const [selectedMachine, setSelectedMachine] = useState(defaultMachine);

  // Generate dynamic root cause based on machine status and risk
  const getRootCause = () => {
    if (!selectedMachine) return 'No machine selected';
    
    const causes: Record<string, Record<string, string>> = {
      critical: {
        'CNC Machine': 'Spindle bearing misalignment detected. Severe vibration patterns suggest imminent mechanical failure.',
        'Pump': 'Hydraulic seal degradation with active fluid leakage. Pressure threshold exceeded.',
        'Compressor': 'Valve assembly wear with abnormal compression cycles causing efficiency loss.',
        'Robotic Arm': 'Joint bearing wear and misalignment detected. Loss of positional accuracy beyond tolerance.',
      },
      warning: {
        'CNC Machine': 'Minor spindle wear detected. Increased vibration suggests maintenance needed within 1-2 weeks.',
        'Pump': 'Slight seal degradation detected. Monitor fluid levels and pressure.',
        'Compressor': 'Reduced compression efficiency. Internal valve inspection recommended.',
        'Robotic Arm': 'Gradual joint wear detected. Performance drift observed in positioning.',
      },
      healthy: {
        'CNC Machine': 'Machine operating within normal parameters. Routine maintenance scheduled.',
        'Pump': 'Hydraulic system functioning optimally. Standard preventive maintenance due.',
        'Compressor': 'Compression efficiency normal. Next service cycle in schedule.',
        'Robotic Arm': 'Arm dynamics stable. Calibration verified, no issues detected.',
      },
    };

    return causes[selectedMachine.status]?.[selectedMachine.name] || 
           'Machine requires maintenance attention based on current status.';
  };

  // Generate urgency level based on risk score
  const getUrgency = () => {
    if (!selectedMachine) return { level: 'NORMAL', color: 'text-slate-600' };
    
    if (selectedMachine.status === 'critical') {
      return { level: 'CRITICAL - Schedule within 24h', color: 'text-red-600' };
    } else if (selectedMachine.status === 'warning') {
      return { level: 'WARNING - Schedule within 1 week', color: 'text-amber-600' };
    }
    return { level: 'ROUTINE - Schedule within 30 days', color: 'text-emerald-600' };
  };

  const maintenanceLogs = [
    {
      id: 1,
      machine: 'CNC Machine',
      date: '2024-01-15',
      type: 'Preventive',
      status: 'Completed',
    },
    {
      id: 2,
      machine: 'Pump',
      date: '2024-01-18',
      type: 'Corrective',
      status: 'In Progress',
    },
    {
      id: 3,
      machine: 'Compressor',
      date: '2024-01-10',
      type: 'Preventive',
      status: 'Completed',
    },
    {
      id: 4,
      machine: 'Robotic Arm',
      date: '2024-01-20',
      type: 'Emergency',
      status: 'Scheduled',
    },
  ];

  const leftContent = (
    <div className="bg-gradient-to-b from-blue-50 to-background dark:from-slate-900 dark:to-background flex flex-col h-screen">
      {/* Header - Fixed */}
      <div className="flex-shrink-0 p-8 border-b border-border">
        <div className="glass-card p-6 bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="grid grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Maintenance</h1>
              <p className="text-sm text-muted-foreground">
                Manage preventive and corrective maintenance schedules
              </p>
            </div>
            <div className="relative h-40 -mr-8">
              <Image
                src="/maintainance.jpg"
                alt="Technician performing maintenance"
                fill
                className="object-cover rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-8 py-6">
        {/* Machine List and Details Grid */}
        <div className="grid grid-cols-2 gap-6 pb-8">
          {/* Left Column - Machine List */}
          <div>
            <h2 className="text-sm font-semibold text-foreground mb-4">
              Action Required ({DUMMY_MACHINES.length} machines)
            </h2>
            <div className="space-y-3">
              {DUMMY_MACHINES.map((machine) => (
                <div
                  key={machine.id}
                  onClick={() => setSelectedMachine(machine)}
                  className={`glass-card p-4 cursor-pointer transition-all hover:shadow-lg ${
                    selectedMachine?.id === machine.id
                      ? 'ring-2 ring-primary shadow-lg'
                      : ''
                  } ${
                    machine.status === 'critical'
                      ? 'border-l-4 border-red-500 bg-red-50 dark:bg-red-900/10'
                      : machine.status === 'warning'
                        ? 'border-l-4 border-amber-500 bg-amber-50 dark:bg-amber-900/10'
                        : 'border-l-4 border-emerald-500'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-medium text-foreground text-sm">
                        {machine.name}
                      </h3>
                      <p className="text-xs text-muted-foreground font-medium">ID: {machine.id}</p>
                    </div>
                    {machine.status !== 'healthy' && (
                      <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground space-y-1">
                    <div>RUL: {machine.rul}d</div>
                    <div>Risk: {machine.riskScore}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Details */}
          <div className="space-y-4">
            {selectedMachine && (
              <>
                <div className="glass-card p-4 bg-gradient-to-br from-blue-50/50 to-cyan-50/50 dark:from-blue-900/10 dark:to-cyan-900/10">
                  <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    Root Cause: {selectedMachine.name}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {getRootCause()}
                  </p>
                </div>

                <div className="glass-card p-4">
                  <h3 className="text-sm font-semibold text-foreground mb-3">Urgency</h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Wrench className="w-4 h-4 text-primary" />
                      <span className={`text-xs font-semibold ${getUrgency().color}`}>
                        {getUrgency().level}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-amber-500" />
                      <span className="text-xs text-foreground">
                        Est. duration: {selectedMachine.status === 'critical' ? '1' : '0.5'} days
                      </span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Maintenance Logs */}
        <div className="glass-card p-6">
          <h2 className="text-sm font-semibold text-foreground mb-4">Maintenance Logs</h2>
          <div className="space-y-2">
            {maintenanceLogs.map((log) => (
              <div
                key={log.id}
                className="flex items-center justify-between p-2 rounded text-xs border-b border-border/50 last:border-0"
              >
                <div>
                  <p className="font-medium text-foreground">{log.machine}</p>
                  <p className="text-muted-foreground">{log.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-foreground">{log.type}</p>
                  <p
                    className={`text-xs ${
                      log.status === 'Completed'
                        ? 'text-emerald-600'
                        : log.status === 'In Progress'
                          ? 'text-blue-600'
                          : 'text-amber-600'
                    }`}
                  >
                    {log.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const rightContent = (
    <div className="p-6 space-y-6 h-screen flex flex-col">
      <div>
        <h2 className="text-sm font-semibold text-foreground mb-4">
          Maintenance Schedule
        </h2>
        <div className="space-y-2">
          {maintenanceLogs.map((log) => (
            <div
              key={log.id}
              className="p-3 rounded-lg glass-card text-xs border-l-2 border-primary"
            >
              <p className="font-medium text-foreground mb-1">{log.machine}</p>
              <p className="text-muted-foreground">{log.date}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <Layout8020 left={leftContent} right={rightContent} minHeight="min-h-[calc(100vh-4rem)]" />
  );
}
