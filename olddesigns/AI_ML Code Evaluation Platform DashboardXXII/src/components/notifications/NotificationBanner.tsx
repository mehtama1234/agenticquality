import React, { forwardRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertCircle, XCircle, X } from 'lucide-react';
import { Button } from '../ui/button';
import { useNotifications, type Notification } from './NotificationContext';

const iconMap = {
  success: CheckCircle2,
  warning: AlertCircle,
  error: XCircle,
  info: AlertCircle
};

const colorMap = {
  success: {
    bg: 'bg-green-50 dark:bg-green-950/20',
    border: 'border-l-green-500',
    icon: 'text-green-600 dark:text-green-400',
    text: 'text-green-800 dark:text-green-200'
  },
  warning: {
    bg: 'bg-amber-50 dark:bg-amber-950/20',
    border: 'border-l-amber-500',
    icon: 'text-amber-600 dark:text-amber-400',
    text: 'text-amber-800 dark:text-amber-200'
  },
  error: {
    bg: 'bg-red-50 dark:bg-red-950/20',
    border: 'border-l-red-500',
    icon: 'text-red-600 dark:text-red-400',
    text: 'text-red-800 dark:text-red-200'
  },
  info: {
    bg: 'bg-blue-50 dark:bg-blue-950/20',
    border: 'border-l-blue-500',
    icon: 'text-blue-600 dark:text-blue-400',
    text: 'text-blue-800 dark:text-blue-200'
  }
};

interface NotificationBannerItemProps {
  notification: Notification;
  onDismiss: (id: string) => void;
}

const NotificationBannerItem = forwardRef<HTMLDivElement, NotificationBannerItemProps>(
  ({ notification, onDismiss }, ref) => {
    const Icon = iconMap[notification.type];
    const colors = colorMap[notification.type];

    return (
      <div
        ref={ref}
        className={`w-full ${colors.bg} ${colors.border} border-l-4 border-r border-t border-b border-gray-200 dark:border-gray-700`}
      >
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3 flex-1">
            <Icon className={`h-5 w-5 ${colors.icon} flex-shrink-0`} />
            <div className="flex-1 min-w-0">
              <p className={`text-[14px] font-medium ${colors.text}`}>
                {notification.title}
              </p>
              {notification.message && (
                <p className={`text-[12px] ${colors.text} opacity-90 mt-1`}>
                  {notification.message}
                </p>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-2 ml-4">
            {notification.actionLabel && notification.onAction && (
              <Button
                variant="ghost"
                size="sm"
                onClick={notification.onAction}
                className={`h-8 px-3 ${colors.text} hover:bg-black/5 dark:hover:bg-white/5`}
              >
                {notification.actionLabel}
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDismiss(notification.id)}
              className={`h-8 w-8 p-0 ${colors.text} hover:bg-black/5 dark:hover:bg-white/5`}
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    );
  }
);

NotificationBannerItem.displayName = 'NotificationBannerItem';

export default function NotificationBanner() {
  const { bannerNotifications, removeNotification } = useNotifications();

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <AnimatePresence mode="popLayout">
        {bannerNotifications.map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, y: -20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <NotificationBannerItem
              notification={notification}
              onDismiss={removeNotification}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}