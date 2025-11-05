import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, AlertCircle, XCircle, Info, X } from 'lucide-react';
import { Button } from '../ui/button';
import { useNotifications, type NotificationType } from './NotificationContext';

const iconMap = {
  success: CheckCircle2,
  warning: AlertCircle,
  error: XCircle,
  info: Info
};

const colorMap = {
  success: {
    bg: 'bg-green-50 dark:bg-green-950/20',
    border: 'border-green-200 dark:border-green-800',
    icon: 'text-green-600 dark:text-green-400',
    text: 'text-green-800 dark:text-green-200'
  },
  warning: {
    bg: 'bg-amber-50 dark:bg-amber-950/20',
    border: 'border-amber-200 dark:border-amber-800',
    icon: 'text-amber-600 dark:text-amber-400',
    text: 'text-amber-800 dark:text-amber-200'
  },
  error: {
    bg: 'bg-[#DC2626]/10 dark:bg-[#DC2626]/10',
    border: 'border-[#DC2626]/20 dark:border-[#DC2626]/30',
    icon: 'text-[#DC2626] dark:text-[#DC2626]',
    text: 'text-[#DC2626] dark:text-[#DC2626]'
  },
  info: {
    bg: 'bg-blue-50 dark:bg-blue-950/20',
    border: 'border-blue-200 dark:border-blue-800',
    icon: 'text-blue-600 dark:text-blue-400',
    text: 'text-blue-800 dark:text-blue-200'
  }
};

interface InlineNotificationProps {
  type: NotificationType;
  title: string;
  message?: string;
  onDismiss?: () => void;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
  id?: string;
}

export default function InlineNotification({
  type,
  title,
  message,
  onDismiss,
  actionLabel,
  onAction,
  className = '',
  id
}: InlineNotificationProps) {
  const { removeNotification } = useNotifications();
  const Icon = iconMap[type];
  const colors = colorMap[type];

  const handleDismiss = () => {
    if (id) {
      removeNotification(id);
    }
    if (onDismiss) {
      onDismiss();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`
        ${colors.bg} ${colors.border} border rounded-lg p-4 
        ${className}
      `}
    >
      <div className="flex items-start gap-3">
        <Icon className={`h-5 w-5 ${colors.icon} flex-shrink-0 mt-0.5`} />
        
        <div className="flex-1 min-w-0">
          <p className={`text-[14px] font-medium ${colors.text}`}>
            {title}
          </p>
          {message && (
            <p className={`text-[14px] ${colors.text} opacity-90 mt-1`}>
              {message}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 ml-4">
          {actionLabel && onAction && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onAction}
              className={`h-8 px-3 ${colors.text} hover:bg-black/5 dark:hover:bg-white/5 font-normal`}
            >
              {actionLabel}
            </Button>
          )}
          
          {(onDismiss || id) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDismiss}
              className={`h-8 w-8 p-0 ${colors.text} hover:bg-black/5 dark:hover:bg-white/5`}
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// Preset components for common use cases
export function SuccessNotification(props: Omit<InlineNotificationProps, 'type'>) {
  return <InlineNotification type="success" {...props} />;
}

export function WarningNotification(props: Omit<InlineNotificationProps, 'type'>) {
  return <InlineNotification type="warning" {...props} />;
}

export function ErrorNotification(props: Omit<InlineNotificationProps, 'type'>) {
  return <InlineNotification type="error" {...props} />;
}

export function InfoNotification(props: Omit<InlineNotificationProps, 'type'>) {
  return <InlineNotification type="info" {...props} />;
}