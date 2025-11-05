import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';
import { useNotifications } from './NotificationContext';
import InlineNotification, { InfoNotification } from './InlineNotification';

export default function NotificationDemo() {
  const { showSuccess, showWarning, showError, showInfo } = useNotifications();
  const [showInlineDemo, setShowInlineDemo] = useState(false);

  const demoNotifications = [
    {
      type: 'success' as const,
      title: 'Code analysis complete - 0 issues found',
      action: () => showSuccess('Code analysis complete - 0 issues found', 'Your code passed all security and quality checks.')
    },
    {
      type: 'warning' as const,
      title: 'Daily budget 80% used - $24 of $30 spent',
      action: () => showWarning('Daily budget 80% used - $24 of $30 spent', 'Consider optimizing your API usage to stay within budget.')
    },
    {
      type: 'error' as const,
      title: 'API connection failed - Check your API key',
      action: () => showError('API connection failed - Check your API key', 'Unable to connect to OpenAI API. Please verify your API key in settings.')
    },
    {
      type: 'info' as const,
      title: 'New model available',
      action: () => showInfo('New model available', 'GPT-4 Turbo is now available with improved performance and lower costs.', {
        autoDismiss: false,
        actionLabel: 'Learn more',
        onAction: () => console.log('Learning more about new model')
      })
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-[24px] font-normal text-[#1A1A1A] dark:text-white mb-2">
          Notification System Demo
        </h1>
        <p className="text-[14px] text-[#6B7280] dark:text-gray-400">
          Test the notification system with different types and behaviors
        </p>
      </div>

      {/* Banner Notifications */}
      <Card className="bg-white dark:bg-gray-900 border border-[#E5E7EB] dark:border-gray-700 shadow-none">
        <CardHeader>
          <CardTitle className="text-[18px] font-medium text-[#1A1A1A] dark:text-white">
            Banner Notifications
          </CardTitle>
          <p className="text-[14px] text-[#6B7280] dark:text-gray-400">
            Full-width notifications that appear below the header and auto-dismiss after 5 seconds
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {demoNotifications.map((notification, index) => (
              <Button
                key={index}
                variant="outline"
                onClick={notification.action}
                className={`h-11 border-[#E5E7EB] dark:border-gray-700 text-left justify-start ${
                  notification.type === 'success' ? 'text-green-700 hover:bg-green-50 dark:text-green-400 dark:hover:bg-green-950/20' :
                  notification.type === 'warning' ? 'text-amber-700 hover:bg-amber-50 dark:text-amber-400 dark:hover:bg-amber-950/20' :
                  notification.type === 'error' ? 'text-[#DC2626] hover:bg-[#DC2626]/10 dark:text-[#DC2626] dark:hover:bg-[#DC2626]/10' :
                  'text-blue-700 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/20'
                }`}
              >
                Show {notification.type} notification
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Inline Notifications */}
      <Card className="bg-white dark:bg-gray-900 border border-[#E5E7EB] dark:border-gray-700 shadow-none">
        <CardHeader>
          <CardTitle className="text-[18px] font-medium text-[#1A1A1A] dark:text-white">
            Inline Notifications
          </CardTitle>
          <p className="text-[14px] text-[#6B7280] dark:text-gray-400">
            Contextual notifications that appear within page content
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            variant="outline"
            onClick={() => setShowInlineDemo(!showInlineDemo)}
            className="border-[#E5E7EB] dark:border-gray-700 text-[#0066CC] hover:bg-[#F0F9FF] dark:hover:bg-blue-950/20"
          >
            {showInlineDemo ? 'Hide' : 'Show'} inline notification demo
          </Button>

          {showInlineDemo && (
            <div className="space-y-4">
              <InfoNotification
                title="Tip: Using GPT-3.5 for this task would save $0.05"
                message="Based on your current usage patterns, switching to GPT-3.5 for simple code generation tasks could reduce costs by up to 70%."
                onDismiss={() => setShowInlineDemo(false)}
                actionLabel="Switch model"
                onAction={() => console.log('Switching to GPT-3.5')}
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Notification Center Info */}
      <Card className="bg-white dark:bg-gray-900 border border-[#E5E7EB] dark:border-gray-700 shadow-none">
        <CardHeader>
          <CardTitle className="text-[18px] font-medium text-[#1A1A1A] dark:text-white">
            Notification Center
          </CardTitle>
          <p className="text-[14px] text-[#6B7280] dark:text-gray-400">
            Access the notification center using the bell icon in the header
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[14px] text-[#6B7280] dark:text-gray-400">
              <div className="w-2 h-2 bg-[#0066CC] rounded-full" />
              <span>Unread notifications are marked with a blue dot</span>
            </div>
            <div className="flex items-center gap-2 text-[14px] text-[#6B7280] dark:text-gray-400">
              <div className="w-2 h-2 bg-[#DC2626] rounded-full" />
              <span>Unread count appears as a red badge on the bell icon</span>
            </div>
            <div className="flex items-center gap-2 text-[14px] text-[#6B7280] dark:text-gray-400">
              <div className="w-2 h-2 bg-gray-300 dark:bg-gray-600 rounded-full" />
              <span>Notifications are grouped by Today, Yesterday, and Earlier</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Usage Examples */}
      <Card className="bg-white dark:bg-gray-900 border border-[#E5E7EB] dark:border-gray-700 shadow-none">
        <CardHeader>
          <CardTitle className="text-[18px] font-medium text-[#1A1A1A] dark:text-white">
            Usage Examples
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <h4 className="text-[14px] font-medium text-[#1A1A1A] dark:text-white">Success Notifications</h4>
              <ul className="text-[14px] text-[#6B7280] dark:text-gray-400 space-y-1 ml-4">
                <li>• Code analysis completed successfully</li>
                <li>• Settings saved</li>
                <li>• API key validated</li>
                <li>• Export completed</li>
              </ul>
            </div>

            <Separator className="bg-[#E5E7EB] dark:bg-gray-700" />

            <div className="space-y-2">
              <h4 className="text-[14px] font-medium text-[#1A1A1A] dark:text-white">Warning Notifications</h4>
              <ul className="text-[14px] text-[#6B7280] dark:text-gray-400 space-y-1 ml-4">
                <li>• Budget usage alerts</li>
                <li>• API rate limit approaching</li>
                <li>• Deprecated model usage</li>
                <li>• Large file processing</li>
              </ul>
            </div>

            <Separator className="bg-[#E5E7EB] dark:bg-gray-700" />

            <div className="space-y-2">
              <h4 className="text-[14px] font-medium text-[#1A1A1A] dark:text-white">Error Notifications</h4>
              <ul className="text-[14px] text-[#6B7280] dark:text-gray-400 space-y-1 ml-4">
                <li>• API connection failures</li>
                <li>• Invalid API keys</li>
                <li>• Processing failures</li>
                <li>• Network errors</li>
              </ul>
            </div>

            <Separator className="bg-[#E5E7EB] dark:bg-gray-700" />

            <div className="space-y-2">
              <h4 className="text-[14px] font-medium text-[#1A1A1A] dark:text-white">Info Notifications</h4>
              <ul className="text-[14px] text-[#6B7280] dark:text-gray-400 space-y-1 ml-4">
                <li>• Cost optimization tips</li>
                <li>• Feature announcements</li>
                <li>• Usage insights</li>
                <li>• Best practice recommendations</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}