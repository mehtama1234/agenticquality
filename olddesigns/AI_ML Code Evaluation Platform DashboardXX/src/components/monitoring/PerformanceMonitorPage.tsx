import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import {
  Activity,
  Zap,
  Wifi,
  CheckCircle2,
  XCircle,
  AlertCircle,
  RefreshCw,
  Clock
} from 'lucide-react';

interface SystemStatus {
  name: string;
  status: 'online' | 'offline';
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  description: string;
  color: string;
}

interface ActivityItem {
  id: string;
  time: string;
  description: string;
  model: string;
  duration: string;
  status: 'success' | 'error' | 'retry';
  icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
}

interface MetricData {
  label: string;
  value: string;
  data: number[];
  color: string;
}

interface Incident {
  id: string;
  time: string;
  title: string;
  description: string;
  impact: string;
  status: 'resolved' | 'ongoing' | 'investigating';
  icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
}

export default function PerformanceMonitorPage() {
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Update last check time every 2 seconds when auto-refresh is on
  useEffect(() => {
    if (!autoRefresh) return;
    
    const interval = setInterval(() => {
      setLastUpdate(new Date());
    }, 2000);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  // System status data
  const systemStatus: SystemStatus[] = [
    {
      name: 'Availability',
      status: 'online',
      icon: Activity,
      value: 'All models online',
      description: 'GPT-4: ● Online\nClaude: ● Online\nGPT-3.5: ● Online',
      color: '#059669'
    },
    {
      name: 'Response Time',
      status: 'online',
      icon: Zap,
      value: '2.3 seconds',
      description: 'Normal range: 2-4s',
      color: '#059669'
    },
    {
      name: 'Success Rate',
      status: 'online',
      icon: Wifi,
      value: '95%',
      description: '19 of 20 succeeded',
      color: '#059669'
    }
  ];

  // Recent activity data
  const recentActivity: ActivityItem[] = [
    {
      id: '1',
      time: '3:45 PM',
      description: 'Fixed login bug',
      model: 'GPT-4',
      duration: '2.3s',
      status: 'success',
      icon: CheckCircle2,
      iconColor: '#059669'
    },
    {
      id: '2',
      time: '3:42 PM',
      description: 'Wrote unit test',
      model: 'Claude',
      duration: '1.8s',
      status: 'success',
      icon: CheckCircle2,
      iconColor: '#059669'
    },
    {
      id: '3',
      time: '3:38 PM',
      description: 'Security check failed',
      model: 'GPT-4',
      duration: 'Timeout',
      status: 'error',
      icon: XCircle,
      iconColor: '#DC2626'
    },
    {
      id: '3-retry',
      time: '3:38 PM',
      description: 'Retried successfully',
      model: 'GPT-4',
      duration: '2.1s',
      status: 'retry',
      icon: RefreshCw,
      iconColor: '#059669'
    },
    {
      id: '4',
      time: '3:35 PM',
      description: 'Updated README',
      model: 'GPT-3.5',
      duration: '0.9s',
      status: 'success',
      icon: CheckCircle2,
      iconColor: '#059669'
    }
  ];

  // Performance metrics data (last hour)
  const performanceMetrics: MetricData[] = [
    {
      label: 'Response Time (last hour)',
      value: 'Avg: 2.3s',
      data: [2.1, 2.5, 2.3, 2.0, 2.4, 2.2, 2.3, 2.6, 2.1, 2.3],
      color: '#0066CC'
    },
    {
      label: 'Success Rate (last hour)',
      value: 'Avg: 95%',
      data: [95, 97, 94, 96, 93, 95, 98, 94, 95, 96],
      color: '#059669'
    },
    {
      label: 'Requests/minute',
      value: 'Avg: 12',
      data: [10, 14, 12, 15, 11, 13, 12, 16, 10, 12],
      color: '#D97706'
    },
    {
      label: 'Error Rate',
      value: 'Avg: 5%',
      data: [5, 3, 6, 4, 7, 5, 2, 6, 5, 4],
      color: '#DC2626'
    }
  ];

  // Today's incidents
  const incidents: Incident[] = [
    {
      id: '1',
      time: '11:43 AM - 11:46 AM',
      title: 'GPT-4 responded slowly (3 minute delay)',
      description: 'Impact: 2 failed requests (automatically retried)',
      impact: '2 failed requests',
      status: 'resolved',
      icon: AlertCircle,
      iconColor: '#D97706'
    }
  ];

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 5) return 'just now';
    if (diffInSeconds < 60) return `${diffInSeconds} seconds ago`;
    
    return `${Math.floor(diffInSeconds / 60)} minutes ago`;
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* PAGE HEADER */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-normal text-[#1A1A1A]">
            System Performance Monitor
          </h1>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`border-[#E5E7EB] ${
              autoRefresh ? 'text-[#059669]' : 'text-[#6B7280]'
            } hover:bg-[#F9FAFB]`}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${autoRefresh ? 'animate-spin' : ''}`} />
            {autoRefresh ? 'Auto-refresh on' : 'Auto-refresh off'}
          </Button>
        </div>
        <p className="text-sm font-normal text-[#6B7280]">
          All systems operational • Last check: {formatTimeAgo(lastUpdate)}
        </p>
      </div>

      {/* SECTION 1: System Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-4"
      >
        <h2 className="text-xl font-medium text-[#1A1A1A]">System Status</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {systemStatus.map((system, index) => {
            const Icon = system.icon;
            return (
              <Card key={index} className="bg-white border border-[#E5E7EB] shadow-none">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Icon className="h-6 w-6" style={{ color: system.color }} />
                      <h3 className="text-lg font-medium text-[#1A1A1A]">{system.name}</h3>
                    </div>
                    
                    <div className="space-y-2">
                      <p className="font-medium text-[#1A1A1A]">{system.value}</p>
                      <div className="text-sm text-[#6B7280] whitespace-pre-line">
                        {system.description.split('\n').map((line, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            {line.includes('●') ? (
                              <>
                                <span>{line.split('●')[0]}</span>
                                <div className="w-2 h-2 rounded-full bg-[#059669]" />
                                <span>{line.split('●')[1]}</span>
                              </>
                            ) : (
                              line
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </motion.div>

      {/* SECTION 2: Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="space-y-4"
      >
        <h2 className="text-xl font-medium text-[#1A1A1A]">Recent Activity</h2>
        
        <Card className="bg-white border border-[#E5E7EB] shadow-none">
          <CardContent className="p-6">
            <div className="space-y-4">
              {recentActivity.map((activity) => {
                const Icon = activity.icon;
                return (
                  <div key={activity.id} className="flex items-start gap-4">
                    <div className="w-16 text-sm text-[#6B7280] flex-shrink-0">
                      {activity.time}
                    </div>
                    
                    <div className="flex items-start gap-3 flex-1">
                      <Icon 
                        className="h-4 w-4 flex-shrink-0 mt-0.5"
                        style={{ color: activity.iconColor }}
                      />
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm text-[#1A1A1A]">{activity.description}</span>
                          <span className="text-sm text-[#6B7280]">•</span>
                          <span className="text-sm text-[#6B7280]">{activity.model}</span>
                          <span className="text-sm text-[#6B7280]">•</span>
                          <span className="text-sm text-[#6B7280]">{activity.duration}</span>
                        </div>
                        
                        {activity.status === 'error' && activity.id === '3' && (
                          <div className="ml-4 text-sm text-[#6B7280]">
                            ↳ See retry below
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* SECTION 3: Performance Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="space-y-4"
      >
        <h2 className="text-xl font-medium text-[#1A1A1A]">Performance Metrics</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {performanceMetrics.map((metric, index) => (
            <Card key={index} className="bg-white border border-[#E5E7EB] shadow-none">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-medium text-[#1A1A1A]">{metric.label}</h3>
                    <span className="text-sm text-[#6B7280]">{metric.value}</span>
                  </div>
                  
                  {/* Simple line chart representation */}
                  <div className="h-16 relative">
                    <svg className="w-full h-full">
                      <defs>
                        <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" style={{ stopColor: metric.color, stopOpacity: 1 }} />
                          <stop offset="100%" style={{ stopColor: metric.color, stopOpacity: 1 }} />
                        </linearGradient>
                      </defs>
                      
                      {/* Grid lines */}
                      <line x1="0%" y1="25%" x2="100%" y2="25%" stroke="#E5E7EB" strokeWidth="1" />
                      <line x1="0%" y1="50%" x2="100%" y2="50%" stroke="#E5E7EB" strokeWidth="1" />
                      <line x1="0%" y1="75%" x2="100%" y2="75%" stroke="#E5E7EB" strokeWidth="1" />
                      
                      {/* Data line */}
                      <polyline
                        points={metric.data.map((value, i) => {
                          const x = (i / (metric.data.length - 1)) * 100;
                          const maxValue = Math.max(...metric.data);
                          const minValue = Math.min(...metric.data);
                          const range = maxValue - minValue || 1;
                          const y = 100 - ((value - minValue) / range) * 80 - 10;
                          return `${x},${y}`;
                        }).join(' ')}
                        fill="none"
                        stroke={`url(#gradient-${index})`}
                        strokeWidth="2"
                      />
                      
                      {/* Data points */}
                      {metric.data.map((value, i) => {
                        const x = (i / (metric.data.length - 1)) * 100;
                        const maxValue = Math.max(...metric.data);
                        const minValue = Math.min(...metric.data);
                        const range = maxValue - minValue || 1;
                        const y = 100 - ((value - minValue) / range) * 80 - 10;
                        return (
                          <circle
                            key={i}
                            cx={`${x}%`}
                            cy={`${y}%`}
                            r="2"
                            fill={metric.color}
                          />
                        );
                      })}
                    </svg>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* SECTION 4: Incidents */}
      {incidents.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="space-y-4"
        >
          <h2 className="text-xl font-medium text-[#1A1A1A]">Today's Incidents</h2>
          
          <div className="space-y-4">
            {incidents.map((incident) => {
              const Icon = incident.icon;
              return (
                <Card key={incident.id} className="bg-white border border-[#E5E7EB] shadow-none">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Icon 
                        className="h-5 w-5 flex-shrink-0 mt-0.5"
                        style={{ color: incident.iconColor }}
                      />
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-[#1A1A1A]">
                            {incident.time}
                          </span>
                          <Badge 
                            variant="outline"
                            className="border-[#059669] text-[#059669]"
                          >
                            {incident.status}
                          </Badge>
                        </div>
                        
                        <h3 className="font-medium text-[#1A1A1A]">{incident.title}</h3>
                        <p className="text-sm text-[#6B7280]">{incident.description}</p>
                        <p className="text-sm font-medium text-[#1A1A1A]">
                          Status: <span className="text-[#059669]">Resolved</span>
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* No incidents state */}
      {incidents.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="space-y-4"
        >
          <h2 className="text-xl font-medium text-[#1A1A1A]">Today's Incidents</h2>
          
          <Card className="bg-white border border-[#E5E7EB] shadow-none">
            <CardContent className="p-12 text-center">
              <CheckCircle2 className="h-12 w-12 text-[#E5E7EB] mx-auto mb-4" />
              <h3 className="text-lg font-medium text-[#1A1A1A] mb-2">No incidents today</h3>
              <p className="text-sm text-[#6B7280]">
                All systems are running smoothly with no reported issues.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}