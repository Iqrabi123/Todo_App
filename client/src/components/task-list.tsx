import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Task } from "@shared/schema";
import TaskItem from "./task-item";
import { Grid3X3, List } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TaskListProps {
  tasks: Task[];
  statusFilter: string;
  setStatusFilter: (filter: string) => void;
  priorityFilter: string;
  setPriorityFilter: (filter: string) => void;
  progress: {
    percentage: number;
    completed: number;
    remaining: number;
  };
  showCompletedFilter?: boolean;
}

export default function TaskList({
  tasks,
  statusFilter,
  setStatusFilter,
  priorityFilter,
  setPriorityFilter,
  progress,
  showCompletedFilter = false,
}: TaskListProps) {
  return (
    <>
      {/* Filter Controls */}
      <Card className="p-4 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            {!showCompletedFilter && (
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium text-gray-700">Filter:</label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-32 border-gray-300 text-sm focus:ring-2 focus:ring-secondary focus:border-transparent">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Tasks</SelectItem>
                    <SelectItem value="overdue">Overdue</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
            <div className="flex items-center space-x-2">
              <label className="text-sm font-medium text-gray-700">Priority:</label>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="w-32 border-gray-300 text-sm focus:ring-2 focus:ring-secondary focus:border-transparent">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="p-2">
              <Grid3X3 className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="p-2 text-secondary">
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>

      {/* Progress Bar */}
      <Card className="p-6 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-gray-800">
            {showCompletedFilter ? "Completed Tasks" : "Today's Progress"}
          </h3>
          <span className="text-sm text-gray-500">{progress.percentage}%</span>
        </div>
        {!showCompletedFilter && (
          <>
            <Progress
              value={progress.percentage}
              className="w-full h-3 bg-gray-200"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>{progress.completed} completed</span>
              <span>{progress.remaining} remaining</span>
            </div>
          </>
        )}
        {showCompletedFilter && (
          <div className="text-sm text-gray-600">
            <span>{progress.completed} tasks completed</span>
          </div>
        )}
      </Card>

      {/* Task List */}
      <div className="space-y-4">
        {tasks.length === 0 ? (
          <Card className="p-8">
            <div className="text-center text-gray-500">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <List className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium mb-2 text-gray-700">No items found</h3>
              <p className="text-sm">
                {showCompletedFilter
                  ? "No completed tasks yet. Mark some tasks as done to see them here!"
                  : statusFilter === "all" && priorityFilter === "all"
                  ? "Start by adding your first task to get organized!"
                  : "Try adjusting your filters to see more tasks."}
              </p>
            </div>
          </Card>
        ) : (
          tasks.map((task) => <TaskItem key={task.id} task={task} />)
        )}
      </div>
    </>
  );
}
