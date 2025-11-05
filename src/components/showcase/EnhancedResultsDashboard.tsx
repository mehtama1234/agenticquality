import React, { useState, useEffect } from 'react';
import {
  ChartBarIcon,
  ClockIcon,
  CheckCircleIcon,
  CurrencyDollarIcon,
  UserGroupIcon,
  SparklesIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  DocumentCheckIcon,
  BoltIcon,
  CalendarIcon,
  CalculatorIcon,
  ArrowRightIcon,
  PlayIcon,
  PauseIcon,
  EyeIcon,
  CpuChipIcon,
  TrophyIcon,
  FireIcon,
  StarIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  subtitle?: string;
  isLive?: boolean;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  changeType,
  icon: Icon,
  color,
  subtitle,
  isLive = false
}) => {
  const changeColor = changeType === 'positive' ? 'text-green-600' : changeType === 'negative' ? 'text-red-600' : 'text-gray-600';
  const ChangeIcon = changeType === 'positive' ? ArrowUpIcon : changeType === 'negative' ? ArrowDownIcon : null;

  return (
    <div className={`bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border-l-4 ${color.replace('bg-', 'border-')}`}>
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 ${color} bg-opacity-10 rounded-lg flex items-center justify-center relative`}>
          <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
          {isLive && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          )}
        </div>
        <div className={`flex items-center space-x-1 text-sm ${changeColor}`}>
          {ChangeIcon && <ChangeIcon className="w-4 h-4" />}
          <span className="font-medium">{change}</span>
        </div>
      </div>
      <div>
        <h3 className="text-3xl font-bold text-gray-900 mb-1">{value}</h3>
        <p className="text-sm text-gray-600">{title}</p>
        {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
        {isLive && (
          <div className="flex items-center space-x-1 mt-2 text-xs text-green-600">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>Live</span>
          </div>
        )}
      </div>
    </div>
  );
};

interface LiveUpdate {
  id: string;
  type: 'case_completed' | 'time_saved' | 'quality_check' | 'human_review';
  message: string;
  value: string;
  timestamp: string;
  color: string;
}

interface BusinessImpactMetric {
  category: string;
  before: number;
  after: number;
  unit: string;
  improvement: string;
  impact: string;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
}

export function EnhancedResultsDashboard() {
  const [selectedTimeRange, setSelectedTimeRange] = useState<'day' | 'week' | 'month'>('week');
  const [isLiveMode, setIsLiveMode] = useState(true);
  const [animatedValues, setAnimatedValues] = useState({
    timeReduction: 0,
    volumeProcessed: 0,
    accuracy: 0,
    costSavings: 0
  });
  const [liveUpdates, setLiveUpdates] = useState<LiveUpdate[]>([]);
  const [showROICalculator, setShowROICalculator] = useState(false);
  const [selectedBusinessMetric, setSelectedBusinessMetric] = useState<string | null>(null);

  // Business impact metrics
  const businessMetrics: BusinessImpactMetric[] = [
    {
      category: 'Processing Speed',
      before: 15,
      after: 4,
      unit: 'minutes per case',
      improvement: '73% faster',
      impact: '$125K saved monthly',
      color: 'text-blue-600',
      icon: ClockIcon
    },
    {
      category: 'Quality Consistency',
      before: 89,
      after: 96.5,
      unit: '% accuracy',
      improvement: '+7.5% improvement',
      impact: '50% fewer errors',
      color: 'text-green-600',
      icon: CheckCircleIcon
    },
    {
      category: 'Human Focus',
      before: 40,
      after: 85,
      unit: '% expert-level work',
      improvement: '+45% strategic focus',
      impact: '3x decision impact',
      color: 'text-purple-600',
      icon: UserGroupIcon
    },
    {
      category: 'Scale Capacity',
      before: 1000,
      after: 5000,
      unit: 'cases per day',
      improvement: '5x throughput',
      impact: 'Same team size',
      color: 'text-orange-600',
      icon: BoltIcon
    }
  ];

  // Animate numbers on mount
  useEffect(() => {
    const duration = 2500;
    const steps = 80;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = Math.min(step / steps, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      
      setAnimatedValues({
        timeReduction: Math.round(73 * easeOutQuart),
        volumeProcessed: Math.round(47250 * easeOutQuart),
        accuracy: Math.round(96.5 * easeOutQuart * 10) / 10,
        costSavings: Math.round(145000 * easeOutQuart)
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, interval);

    return () => clearTimeout(timer);
  }, []);

  // Live updates simulation
  useEffect(() => {
    if (!isLiveMode) return;

    const generateUpdate = (): LiveUpdate => {
      const updates = [
        {
          type: 'case_completed' as const,
          message: 'Medical case P-2024-',
          value: Math.floor(Math.random() * 9999).toString().padStart(4, '0'),
          color: 'text-green-600'
        },
        {
          type: 'time_saved' as const,
          message: 'Time saved: ',
          value: `${Math.floor(Math.random() * 12 + 8)} minutes`,
          color: 'text-blue-600'
        },
        {
          type: 'quality_check' as const,
          message: 'Quality validation: ',
          value: `${Math.floor(Math.random() * 5 + 95)}% confidence`,
          color: 'text-purple-600'
        },
        {
          type: 'human_review' as const,
          message: 'Human review routed: ',
          value: 'Low confidence case',
          color: 'text-orange-600'
        }
      ];

      const selected = updates[Math.floor(Math.random() * updates.length)];
      return {
        id: `update-${Date.now()}`,
        ...selected,
        timestamp: new Date().toLocaleTimeString()
      };
    };

    const interval = setInterval(() => {
      setLiveUpdates(prev => {
        const newUpdate = generateUpdate();
        return [newUpdate, ...prev.slice(0, 4)]; // Keep last 5 updates
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isLiveMode]);

  // Chart data
  const timelineData = {
    labels: selectedTimeRange === 'day' 
      ? ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00']
      : selectedTimeRange === 'week'
      ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
      : ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'AI Automated (85%+)',
        data: selectedTimeRange === 'day'
          ? [420, 480, 520, 580, 610, 550, 490]
          : selectedTimeRange === 'week'
          ? [2800, 3200, 3450, 3680, 3920, 2400, 2100]
          : [12500, 13200, 14100, 14800],
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Human Review (<85%)',
        data: selectedTimeRange === 'day'
          ? [80, 95, 110, 125, 105, 90, 75]
          : selectedTimeRange === 'week'
          ? [450, 480, 510, 490, 470, 380, 340]
          : [1800, 1950, 2100, 2000],
        borderColor: 'rgb(168, 85, 247)',
        backgroundColor: 'rgba(168, 85, 247, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const confidenceDistribution = {
    labels: ['95-100% (Auto)', '85-95% (Review)', '70-85% (Expert)', '<70% (Escalate)'],
    datasets: [{
      data: [42, 38, 15, 5],
      backgroundColor: [
        'rgba(34, 197, 94, 0.8)',
        'rgba(59, 130, 246, 0.8)',
        'rgba(251, 191, 36, 0.8)',
        'rgba(239, 68, 68, 0.8)'
      ],
      borderWidth: 0
    }]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-gradient-to-r from-green-100 to-blue-100 rounded-full mb-6">
            <TrophyIcon className="w-8 h-8 text-green-600 mr-2" />
            <ChartBarIcon className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Production Success Metrics
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Your AI-powered annotation workflow is delivering measurable business impact across speed, quality, and cost
          </p>

          <div className="flex items-center justify-center space-x-4">
            <button
              onClick={() => setIsLiveMode(!isLiveMode)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                isLiveMode 
                  ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {isLiveMode ? <PauseIcon className="w-4 h-4" /> : <PlayIcon className="w-4 h-4" />}
              <span>{isLiveMode ? 'Live Updates' : 'Paused'}</span>
            </button>
            
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <GlobeAltIcon className="w-4 h-4" />
              <span>Connected to 3 production environments</span>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <MetricCard
            title="Time Reduction"
            value={`${animatedValues.timeReduction}%`}
            change="+8% this week"
            changeType="positive"
            icon={ClockIcon}
            color="bg-blue-600"
            subtitle="vs manual baseline"
            isLive={isLiveMode}
          />
          <MetricCard
            title="Cases Processed"
            value={`${animatedValues.volumeProcessed.toLocaleString()}`}
            change="+3,200 today"
            changeType="positive"
            icon={DocumentCheckIcon}
            color="bg-green-600"
            subtitle="this month"
            isLive={isLiveMode}
          />
          <MetricCard
            title="Quality Score"
            value={`${animatedValues.accuracy}%`}
            change="+1.5% improvement"
            changeType="positive"
            icon={CheckCircleIcon}
            color="bg-purple-600"
            subtitle="accuracy maintained"
            isLive={isLiveMode}
          />
          <MetricCard
            title="Cost Savings"
            value={`$${animatedValues.costSavings.toLocaleString()}`}
            change="+$28K this month"
            changeType="positive"
            icon={CurrencyDollarIcon}
            color="bg-indigo-600"
            subtitle="operational savings"
            isLive={isLiveMode}
          />
        </div>

        {/* Live Updates Feed */}
        {isLiveMode && liveUpdates.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-12 border border-green-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-3"></div>
                Live Production Activity
              </h3>
              <span className="text-sm text-gray-500">Last update: {liveUpdates[0]?.timestamp}</span>
            </div>
            <div className="space-y-2">
              {liveUpdates.map((update, index) => (
                <div 
                  key={update.id}
                  className={`flex items-center justify-between p-3 rounded-lg transition-all duration-300 ${
                    index === 0 ? 'bg-green-50 border border-green-200' : 'bg-gray-50'
                  }`}
                >
                  <span className="text-sm text-gray-700">
                    {update.message}
                    <span className={`font-semibold ${update.color}`}>{update.value}</span>
                  </span>
                  <span className="text-xs text-gray-500">{update.timestamp}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Business Impact Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {businessMetrics.map((metric, index) => (
            <div
              key={metric.category}
              className={`bg-white rounded-xl shadow-lg p-6 cursor-pointer transition-all duration-300 hover:shadow-xl ${
                selectedBusinessMetric === metric.category ? 'ring-2 ring-blue-300 bg-blue-50' : ''
              }`}
              onClick={() => setSelectedBusinessMetric(
                selectedBusinessMetric === metric.category ? null : metric.category
              )}
            >
              <div className="flex items-center justify-between mb-4">
                <metric.icon className={`w-8 h-8 ${metric.color}`} />
                <FireIcon className="w-4 h-4 text-orange-500" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">{metric.category}</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Before:</span>
                  <span className="text-red-600 font-medium">{metric.before} {metric.unit}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">After:</span>
                  <span className="text-green-600 font-medium">{metric.after} {metric.unit}</span>
                </div>
                <div className={`text-sm font-semibold ${metric.color} pt-2 border-t`}>
                  {metric.improvement}
                </div>
                <div className="text-xs text-gray-500">{metric.impact}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {/* Timeline Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Processing Volume & Quality</h3>
              <div className="flex space-x-2">
                {(['day', 'week', 'month'] as const).map(range => (
                  <button
                    key={range}
                    onClick={() => setSelectedTimeRange(range)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      selectedTimeRange === range
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {range.charAt(0).toUpperCase() + range.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <Line 
              data={timelineData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'bottom'
                  }
                },
                scales: {
                  y: {
                    beginAtZero: true
                  }
                }
              }}
              height={280}
            />
          </div>

          {/* Confidence Distribution */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">AI Confidence Routing</h3>
            <Doughnut
              data={confidenceDistribution}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'bottom',
                    labels: {
                      boxWidth: 12,
                      font: {
                        size: 10
                      }
                    }
                  }
                }
              }}
              height={280}
            />
          </div>
        </div>

        {/* Success Stories with ROI */}
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 rounded-2xl shadow-xl p-8 text-white mb-12">
          <div className="text-center mb-8">
            <StarIcon className="w-12 h-12 mx-auto mb-4 text-yellow-300" />
            <h2 className="text-3xl font-bold mb-2">Production Success Stories</h2>
            <p className="text-blue-100">Real results from live deployments across industries</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-blue-100/20 rounded-lg flex items-center justify-center">
                  <EyeIcon className="w-5 h-5" />
                </div>
                <h4 className="font-semibold">Medical Imaging - Mercy Hospital</h4>
              </div>
              <div className="space-y-2 text-sm text-blue-100">
                <p>• 15 min → 4 min per pneumonia screening</p>
                <p>• 2,500 cases processed weekly</p>
                <p>• $47K monthly savings achieved</p>
                <p>• 96.8% accuracy maintained</p>
              </div>
              <div className="mt-4 text-2xl font-bold text-yellow-300">73% Time Reduction</div>
            </div>

            <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-green-100/20 rounded-lg flex items-center justify-center">
                  <DocumentCheckIcon className="w-5 h-5" />
                </div>
                <h4 className="font-semibold">Financial Docs - FinTech Corp</h4>
              </div>
              <div className="space-y-2 text-sm text-blue-100">
                <p>• 12,000 invoices daily processing</p>
                <p>• OCR + validation pipeline</p>
                <p>• $125K monthly cost reduction</p>
                <p>• 98.2% accuracy on key fields</p>
              </div>
              <div className="mt-4 text-2xl font-bold text-yellow-300">5x Scale Increase</div>
            </div>

            <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-purple-100/20 rounded-lg flex items-center justify-center">
                  <UserGroupIcon className="w-5 h-5" />
                </div>
                <h4 className="font-semibold">Support Analytics - TechStart Inc</h4>
              </div>
              <div className="space-y-2 text-sm text-blue-100">
                <p>• Multi-channel sentiment analysis</p>
                <p>• 8,500 tickets weekly</p>
                <p>• 70% human review reduction</p>
                <p>• $89K operational savings</p>
              </div>
              <div className="mt-4 text-2xl font-bold text-yellow-300">$2.1M Annual ROI</div>
            </div>
          </div>

          {/* Overall ROI Summary */}
          <div className="bg-white/10 rounded-xl p-6 text-center backdrop-blur-sm">
            <h3 className="text-xl font-bold mb-4">Platform-Wide Performance</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <div className="text-3xl font-bold text-yellow-300">73%</div>
                <div className="text-sm text-blue-100">Average Time Reduction</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-yellow-300">5.2x</div>
                <div className="text-sm text-blue-100">Processing Scale Increase</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-yellow-300">96.8%</div>
                <div className="text-sm text-blue-100">Quality Maintained</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-yellow-300">$4.2M</div>
                <div className="text-sm text-blue-100">Total Annual Savings</div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA - Next Steps */}
        <div className="text-center bg-white rounded-xl shadow-lg p-8">
          <CheckCircleIcon className="w-12 h-12 text-green-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Workflow is Production-Ready</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Your AI-powered annotation system is live, delivering measurable results, and ready to scale across your organization
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="px-8 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all duration-200 flex items-center justify-center">
              <DocumentCheckIcon className="w-5 h-5 mr-2" />
              Export Full Report
            </button>
            <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center">
              <CalendarIcon className="w-5 h-5 mr-2" />
              Schedule Scale Planning
            </button>
            <button className="px-8 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center">
              <ArrowRightIcon className="w-5 h-5 mr-2" />
              Deploy Next Workflow
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}