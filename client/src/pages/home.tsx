import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Task } from "@shared/schema";
import TaskForm from "@/components/task-form";
import TaskList from "@/components/task-list";
import { CheckSquare, Bell, BellOff, ListTodo, CheckCircle2, Sun, Moon } from "lucide-react";
import { useNotifications } from "@/hooks/use-notifications";
import { useTheme } from "@/contexts/theme-context";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Home() {
  const [activeTab, setActiveTab] = useState<string>("active");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const { notificationsEnabled, toggleNotifications, requestPermission } = useNotifications();
  const { theme, toggleTheme } = useTheme();

  const { data: tasks = [], isLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  useEffect(() => {
    // Request notification permission on first load
    if (Notification.permission === "default") {
      requestPermission();
    }
  }, [requestPermission]);

  // Separate active and completed tasks
  const activeTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);

  // Filter active tasks based on current filters
  const filteredActiveTasks = activeTasks.filter((task) => {
    if (statusFilter === "overdue") {
      if (!task.dueDate) return false;
      return new Date(task.dueDate) < new Date();
    }
    
    if (priorityFilter !== "all" && task.priority !== priorityFilter) return false;
    
    return true;
  });

  // Filter completed tasks (only priority filter applies)
  const filteredCompletedTasks = completedTasks.filter((task) => {
    if (priorityFilter !== "all" && task.priority !== priorityFilter) return false;
    return true;
  });

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    urgent: tasks.filter(t => t.priority === "urgent" && !t.completed).length,
  };

  const progress = {
    percentage: stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0,
    completed: stats.completed,
    remaining: stats.total - stats.completed,
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-app-background to-gray-50 dark:from-app-background dark:to-gray-900 flex items-center justify-center">
        <div className="text-text-color">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-app-background to-gray-50 dark:from-app-background dark:to-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white dark:bg-card shadow-sm border-b border-gray-200 dark:border-gray-700 backdrop-blur-sm bg-white/95 dark:bg-card/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-urgent to-high rounded-xl flex items-center justify-center">
                <CheckSquare className="text-white text-lg" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-text-color">TaskFlow</h1>
                <p className="text-sm text-gray-500">Smart TODO Manager</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={toggleTheme}
                className="flex items-center space-x-2 px-3 py-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
                <span className="text-sm font-medium">{theme === "dark" ? "Light" : "Dark"}</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={toggleNotifications}
                className="flex items-center space-x-2 px-3 py-2 bg-secondary/10 text-secondary border-secondary/20 hover:bg-secondary/20"
              >
                {notificationsEnabled ? (
                  <Bell className="w-4 h-4" />
                ) : (
                  <BellOff className="w-4 h-4" />
                )}
                <span className="text-sm font-medium">Notifications</span>
                {notificationsEnabled && (
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                )}
              </Button>
              <div className="flex items-center space-x-4 text-sm">
                <div className="text-center">
                  <div className="font-semibold text-lg">{stats.total}</div>
                  <div className="text-gray-500">Total</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-lg text-success">{stats.completed}</div>
                  <div className="text-gray-500">Done</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-lg text-urgent">{stats.urgent}</div>
                  <div className="text-gray-500">Urgent</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Task Form */}
          <div className="lg:col-span-1">
            <TaskForm />
          </div>

          {/* Task Tabs */}
          <div className="lg:col-span-2">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="active" className="flex items-center space-x-2">
                  <ListTodo className="w-4 h-4" />
                  <span>Active Tasks</span>
                  <span className="ml-1 px-2 py-0.5 bg-secondary/20 text-secondary rounded-full text-xs">
                    {activeTasks.length}
                  </span>
                </TabsTrigger>
                <TabsTrigger value="completed" className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Completed</span>
                  <span className="ml-1 px-2 py-0.5 bg-success/20 text-success rounded-full text-xs">
                    {completedTasks.length}
                  </span>
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="active">
                <TaskList
                  tasks={filteredActiveTasks}
                  statusFilter={statusFilter}
                  setStatusFilter={setStatusFilter}
                  priorityFilter={priorityFilter}
                  setPriorityFilter={setPriorityFilter}
                  progress={progress}
                  showCompletedFilter={false}
                />
              </TabsContent>
              
              <TabsContent value="completed">
                <TaskList
                  tasks={filteredCompletedTasks}
                  statusFilter="completed"
                  setStatusFilter={() => {}}
                  priorityFilter={priorityFilter}
                  setPriorityFilter={setPriorityFilter}
                  progress={{
                    percentage: 100,
                    completed: completedTasks.length,
                    remaining: 0,
                  }}
                  showCompletedFilter={true}
                />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
