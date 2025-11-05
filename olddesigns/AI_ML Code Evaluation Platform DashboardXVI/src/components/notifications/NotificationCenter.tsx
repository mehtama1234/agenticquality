import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, CheckCircle2, AlertCircle, XCircle, Check } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Separator } from '../ui/separator';
import { ScrollArea } from '../ui/scroll-area';
import { useNotifications, type Notification } from './NotificationContext';

const iconMap = {
  success: CheckCircle2,
  warning: AlertCircle,
  error: XCircle,
  info: AlertCircle
};

const colorMap = {
  success: 'text-green-600 dark:text-green-400',
  warning: 'text-amber-600 dark:text-amber-400',
  error: 'text-red-600 dark:text-red-400',
  info: 'text-blue-600 dark:text-blue-400'
};

function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? '' : 's'} ago`;
  if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;
  if (days === 1) return 'Yesterday';
  return `${days} days ago`;
}

function groupNotificationsByDate(notifications: Notification[]) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const groups: { [key: string]: Notification[] } = {
    Today: [],
    Yesterday: [],
    Earlier: []
  };

  notifications.forEach(notification => {
    const notificationDate = new Date(notification.timestamp);
    notificationDate.setHours(0, 0, 0, 0);

    if (notificationDate.getTime() === today.getTime()) {
      groups.Today.push(notification);
    } else if (notificationDate.getTime() === yesterday.getTime()) {
      groups.Yesterday.push(notification);
    } else {
      groups.Earlier.push(notification);
    }
  });

  // Remove empty groups
  Object.keys(groups).forEach(key => {
    if (groups[key].length === 0) {
      delete groups[key];
    }
  });

  return groups;
}

interface NotificationItemProps {
  notification: Notification;
  onMarkAsRead: (id: string) => void;
}

function NotificationItem({ notification, onMarkAsRead }: NotificationItemProps) {
  const Icon = iconMap[notification.type];
  const iconColor = colorMap[notification.type];

  const handleClick = () => {
    if (!notification.isRead) {
      onMarkAsRead(notification.id);
    }
    
    if (notification.onAction) {
      notification.onAction();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.2 }}
      className={`flex items-start gap-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-lg cursor-pointer transition-colors ${
        !notification.isRead ? 'bg-blue-50/30 dark:bg-blue-950/20' : ''
      }`}
      onClick={handleClick}
    >
      <Icon className={`h-4 w-4 mt-0.5 flex-shrink-0 ${iconColor}`} />
      
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <p className={`text-[14px] ${!notification.isRead ? 'font-medium' : 'font-normal'} text-[#1A1A1A] dark:text-white`}>
              {notification.title}
            </p>
            {notification.message && (
              <p className="text-[12px] text-[#6B7280] dark:text-gray-400 mt-1">
                {notification.message}
              </p>
            )}
            <p className="text-[11px] text-[#6B7280] dark:text-gray-500 mt-1">
              {formatTimeAgo(notification.timestamp)}
            </p>
          </div>
          
          {!notification.isRead && (
            <div className="w-2 h-2 bg-[#0066CC] rounded-full flex-shrink-0 mt-1.5" />
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function NotificationCenter() {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const [isOpen, setIsOpen] = useState(false);

  const groupedNotifications = groupNotificationsByDate(notifications.slice(0, 20)); // Show latest 20

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 relative"
          aria-label={`Notifications ${unreadCount > 0 ? `(${unreadCount} unread)` : ''}`}
        >
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-[10px] font-medium bg-[#DC2626] hover:bg-[#DC2626]"
            >
              {unreadCount > 99 ? '99+' : unreadCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      
      <PopoverContent 
        className="w-80 p-0 mr-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 shadow-lg" 
        align="end"
        sideOffset={8}
      >
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h3 className="text-[16px] font-medium text-[#1A1A1A] dark:text-white">
              Notifications
            </h3>
            {unreadCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={markAllAsRead}
                className="h-8 px-3 text-[#0066CC] hover:bg-[#F0F9FF] dark:hover:bg-blue-950/20"
              >
                <Check className="h-3 w-3 mr-1" />
                Mark all read
              </Button>
            )}
          </div>
        </div>

        <ScrollArea className="max-h-96">
          {notifications.length === 0 ? (
            <div className="p-8 text-center">
              <Bell className="h-8 w-8 text-gray-400 dark:text-gray-600 mx-auto mb-3" />
              <p className="text-[14px] text-[#6B7280] dark:text-gray-400">
                No notifications yet
              </p>
              <p className="text-[12px] text-[#6B7280] dark:text-gray-500 mt-1">
                We'll notify you when something important happens
              </p>
            </div>
          ) : (
            <div className="p-2">
              <AnimatePresence>
                {Object.entries(groupedNotifications).map(([groupName, groupNotifications]) => (
                  <div key={groupName} className="mb-4 last:mb-2">
                    <div className="px-2 py-1 mb-2">
                      <h4 className="text-[12px] font-medium text-[#6B7280] dark:text-gray-400 uppercase tracking-wide">
                        {groupName}
                      </h4>
                    </div>
                    
                    <div className="space-y-1">
                      {groupNotifications.map((notification) => (
                        <NotificationItem
                          key={notification.id}
                          notification={notification}
                          onMarkAsRead={markAsRead}
                        />
                      ))}
                    </div>
                    
                    {groupName !== 'Earlier' && Object.keys(groupedNotifications).indexOf(groupName) < Object.keys(groupedNotifications).length - 1 && (
                      <Separator className="mt-3 bg-gray-200 dark:bg-gray-700" />
                    )}
                  </div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </ScrollArea>

        {notifications.length > 0 && (
          <div className="p-3 border-t border-gray-200 dark:border-gray-700">
            <Button
              variant="ghost"
              size="sm"
              className="w-full text-[#0066CC] hover:bg-[#F0F9FF] dark:hover:bg-blue-950/20 h-8"
              onClick={() => setIsOpen(false)}
            >
              View all notifications
            </Button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}