import React, { useState, useEffect } from 'react';
import {
  ChartBarIcon,
  ClockIcon,
  CheckCircleIcon,
  TrendingUpIcon,
  CurrencyDollarIcon,
  UserGroupIcon,
  SparklesIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  DocumentCheckIcon,
  BoltIcon,
  CalendarIcon,
  CalculatorIcon,
  ArrowRightIcon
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
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  changeType,
  icon: Icon,
  color,
  subtitle
}) => {
  const changeColor = changeType === 'positive' ? 'text-green-600' : changeType === 'negative' ? 'text-red-600' : 'text-gray-600';
  const ChangeIcon = changeType === 'positive' ? ArrowUpIcon : changeType === 'negative' ? ArrowDownIcon : null;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 ${color} bg-opacity-10 rounded-lg flex items-center justify-center`}>
          <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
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
      </div>
    </div>
  );
};

interface ROICalculation {
  currentCost: number;
  projectedCost: number;
  savings: number;
  roi: number;
  paybackPeriod: number;
}

export function ResultsDashboard() {
  const [selectedTimeRange, setSelectedTimeRange] = useState<'day' | 'week' | 'month'>('week');
  const [animatedValues, setAnimatedValues] = useState({
    timeReduction: 0,
    volumeProcessed: 0,
    accuracy: 0,
    costSavings: 0
  });
  const [showROICalculator, setShowROICalculator] = useState(false);
  const [roiInputs, setRoiInputs] = useState({
    annotators: 10,
    hourlyRate: 25,
    volumePerDay: 1000,
    hoursPerDay: 8
  });

  // Animate numbers on mount
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      
      setAnimatedValues({
        timeReduction: Math.round(73 * progress),
        volumeProcessed: Math.round(45000 * progress),
        accuracy: Math.round(96.5 * progress * 10) / 10,
        costSavings: Math.round(125000 * progress)
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  // Calculate ROI
  const calculateROI = (): ROICalculation => {
    const { annotators, hourlyRate, volumePerDay, hoursPerDay } = roiInputs;
    const currentMonthlyCost = annotators * hourlyRate * hoursPerDay * 22; // 22 working days
    const projectedMonthlyCost = currentMonthlyCost * 0.27; // 73% reduction
    const monthlySavings = currentMonthlyCost - projectedMonthlyCost;
    const platformCost = 15000; // Estimated platform cost
    const netSavings = monthlySavings - platformCost;
    const roi = (netSavings / platformCost) * 100;
    const paybackPeriod = platformCost / monthlySavings;

    return {
      currentCost: currentMonthlyCost,
      projectedCost: projectedMonthlyCost,
      savings: monthlySavings,
      roi: Math.round(roi),
      paybackPeriod: Math.round(paybackPeriod * 10) / 10
    };
  };

  const roiCalc = calculateROI();

  // Chart data
  const timelineData = {
    labels: selectedTimeRange === 'day' 
      ? ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00']
      : selectedTimeRange === 'week'
      ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
      : ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'AI Automated',
        data: selectedTimeRange === 'day'
          ? [320, 380, 420, 480, 510, 450, 390]
          : selectedTimeRange === 'week'
          ? [2100, 2300, 2450, 2380, 2520, 1800, 1650]
          : [8500, 9200, 9800, 10200],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Human Reviewed',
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
    labels: ['95-100%', '85-95%', '70-85%', '<70%'],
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

  const performanceComparison = {
    labels: ['Time per Task', 'Error Rate', 'Volume Capacity', 'Quality Score'],
    datasets: [
      {
        label: 'Before',
        data: [15, 8, 100, 85],
        backgroundColor: 'rgba(239, 68, 68, 0.7)'
      },
      {
        label: 'After',
        data: [4, 2, 500, 96],
        backgroundColor: 'rgba(34, 197, 94, 0.7)'
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-2 bg-green-100 rounded-full mb-4">
            <ChartBarIcon className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Production Results & ROI
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real-time metrics showing the impact of your AI-powered annotation workflow
          </p>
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
            subtitle="vs manual process"
          />
          <MetricCard
            title="Volume Processed"
            value={`${animatedValues.volumeProcessed.toLocaleString()}`}
            change="+2,500 today"
            changeType="positive"
            icon={DocumentCheckIcon}
            color="bg-green-600"
            subtitle="annotations this month"
          />
          <MetricCard
            title="Quality Score"
            value={`${animatedValues.accuracy}%`}
            change="+1.2%"
            changeType="positive"
            icon={CheckCircleIcon}
            color="bg-purple-600"
            subtitle="accuracy maintained"
          />
          <MetricCard
            title="Cost Savings"
            value={`$${animatedValues.costSavings.toLocaleString()}`}
            change="+$15K this month"
            changeType="positive"
            icon={CurrencyDollarIcon}
            color="bg-indigo-600"
            subtitle="compared to baseline"
          />
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {/* Timeline Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Annotation Volume</h3>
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
              height={250}
            />
          </div>

          {/* Confidence Distribution */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Confidence Distribution</h3>
            <Doughnut
              data={confidenceDistribution}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'bottom'
                  }
                }
              }}
              height={250}
            />
          </div>
        </div>

        {/* Performance Comparison */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-12">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Before vs After Comparison</h3>
          <Bar
            data={performanceComparison}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  position: 'top'
                }
              },
              scales: {
                y: {
                  beginAtZero: true
                }
              }
            }}
            height={200}
          />
        </div>

        {/* ROI Calculator */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 text-white">
          <div className="text-center mb-8">
            <CalculatorIcon className="w-12 h-12 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-2">ROI Calculator</h2>
            <p className="text-blue-100">Calculate your potential savings with Agentic Quality</p>
          </div>

          {!showROICalculator ? (
            <div className="text-center">
              <button
                onClick={() => setShowROICalculator(true)}
                className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                Calculate Your ROI
              </button>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-sm font-medium text-blue-100 mb-2">
                    Number of Annotators
                  </label>
                  <input
                    type="number"
                    value={roiInputs.annotators}
                    onChange={(e) => setRoiInputs(prev => ({ ...prev, annotators: parseInt(e.target.value) || 0 }))}
                    className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-blue-100 mb-2">
                    Hourly Rate ($)
                  </label>
                  <input
                    type="number"
                    value={roiInputs.hourlyRate}
                    onChange={(e) => setRoiInputs(prev => ({ ...prev, hourlyRate: parseInt(e.target.value) || 0 }))}
                    className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-blue-100 mb-2">
                    Annotations per Day
                  </label>
                  <input
                    type="number"
                    value={roiInputs.volumePerDay}
                    onChange={(e) => setRoiInputs(prev => ({ ...prev, volumePerDay: parseInt(e.target.value) || 0 }))}
                    className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-blue-100 mb-2">
                    Hours per Day
                  </label>
                  <input
                    type="number"
                    value={roiInputs.hoursPerDay}
                    onChange={(e) => setRoiInputs(prev => ({ ...prev, hoursPerDay: parseInt(e.target.value) || 0 }))}
                    className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6 bg-white/10 rounded-xl p-6">
                <div className="text-center">
                  <div className="text-3xl font-bold">${roiCalc.savings.toLocaleString()}</div>
                  <div className="text-sm text-blue-100">Monthly Savings</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">{roiCalc.roi}%</div>
                  <div className="text-sm text-blue-100">Return on Investment</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">{roiCalc.paybackPeriod} months</div>
                  <div className="text-sm text-blue-100">Payback Period</div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Success Stories */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <SparklesIcon className="w-5 h-5 text-blue-600" />
              </div>
              <h4 className="font-semibold text-gray-900">Medical Imaging</h4>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Reduced pneumonia detection annotation time from 15 minutes to 4 minutes per image
            </p>
            <div className="text-2xl font-bold text-blue-600">73% faster</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <DocumentCheckIcon className="w-5 h-5 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900">Financial Documents</h4>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Processing 10,000+ invoices daily with 96% accuracy and minimal human review
            </p>
            <div className="text-2xl font-bold text-green-600">10x volume</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <UserGroupIcon className="w-5 h-5 text-purple-600" />
              </div>
              <h4 className="font-semibold text-gray-900">Customer Support</h4>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Multi-channel sentiment analysis with 70% reduction in manual review requirements
            </p>
            <div className="text-2xl font-bold text-purple-600">$2M saved</div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-2 text-sm text-gray-600 mb-4">
            <CheckCircleIcon className="w-5 h-5 text-green-600" />
            <span>Your workflow is live and delivering results</span>
          </div>
          <div className="flex justify-center space-x-4">
            <button className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
              Export Report
            </button>
            <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center space-x-2">
              <span>Schedule Demo</span>
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}