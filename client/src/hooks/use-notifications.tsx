import { useState, useEffect, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { Task } from "@shared/schema";
import { isPast, isWithinInterval, addMinutes, addHours } from "date-fns";

export function useNotifications() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [permission, setPermission] = useState<NotificationPermission>("default");

  const { data: tasks = [] } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  useEffect(() => {
    if ("Notification" in window) {
      setPermission(Notification.permission);
      setNotificationsEnabled(
        Notification.permission === "granted" && 
        localStorage.getItem("notifications-enabled") !== "false"
      );
    }
  }, []);

  const requestPermission = useCallback(async () => {
    if ("Notification" in window && Notification.permission === "default") {
      const result = await Notification.requestPermission();
      setPermission(result);
      if (result === "granted") {
        setNotificationsEnabled(true);
        localStorage.setItem("notifications-enabled", "true");
      }
    }
  }, []);

  const toggleNotifications = useCallback(() => {
    if (permission === "granted") {
      const newState = !notificationsEnabled;
      setNotificationsEnabled(newState);
      localStorage.setItem("notifications-enabled", newState.toString());
    } else if (permission === "default") {
      requestPermission();
    }
  }, [notificationsEnabled, permission, requestPermission]);

  const showNotification = useCallback((task: Task) => {
    if (!notificationsEnabled || permission !== "granted") return;

    const notification = new Notification("Task Reminder", {
      body: `${task.title} is due soon!`,
      icon: "/favicon.ico",
      tag: task.id,
      requireInteraction: true,
    });

    notification.onclick = () => {
      window.focus();
      notification.close();
    };

    // Auto-close after 10 seconds
    setTimeout(() => {
      notification.close();
    }, 10000);
  }, [notificationsEnabled, permission]);

  // Check for tasks that need notifications
  useEffect(() => {
    if (!notificationsEnabled || !tasks.length) return;

    const now = new Date();
    const urgentTasks = tasks.filter(task => {
      if (task.completed || !task.dueDate) return false;
      
      const dueDate = new Date(task.dueDate);
      const isUrgent = task.priority === "urgent" || task.priority === "high";
      
      // Show notification if task is due within 30 minutes for urgent/high priority
      // or within 1 hour for other priorities
      const notificationWindow = isUrgent ? addMinutes(now, 30) : addHours(now, 1);
      
      return isWithinInterval(dueDate, { start: now, end: notificationWindow }) ||
             (isPast(dueDate) && task.priority === "urgent");
    });

    urgentTasks.forEach(task => {
      // Check if we've already shown a notification for this task recently
      const lastNotified = localStorage.getItem(`notification-${task.id}`);
      const thirtyMinutesAgo = addMinutes(now, -30).getTime();
      
      if (!lastNotified || parseInt(lastNotified) < thirtyMinutesAgo) {
        showNotification(task);
        localStorage.setItem(`notification-${task.id}`, now.getTime().toString());
      }
    });
  }, [tasks, notificationsEnabled, showNotification]);

  return {
    notificationsEnabled,
    permission,
    toggleNotifications,
    requestPermission,
  };
}
