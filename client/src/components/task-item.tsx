import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Task } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2, Calendar, Clock, Check, TriangleAlert, Flag, Bell } from "lucide-react";
import { format, isPast, isToday, isYesterday } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import DeleteConfirmationModal from "./delete-confirmation-modal";

interface TaskItemProps {
  task: Task;
}

export default function TaskItem({ task }: TaskItemProps) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const updateTaskMutation = useMutation({
    mutationFn: async (updates: Partial<Task>) => {
      const response = await apiRequest("PATCH", `/api/tasks/${task.id}`, updates);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({
        title: task.completed ? "Task completed" : "Task updated",
        description: task.completed ? "Great job!" : "Task has been updated successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update task. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("DELETE", `/api/tasks/${task.id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({
        title: "Task deleted",
        description: "Task has been removed successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete task. Please try again.",
        variant: "destructive",
      });
    },
  });

  const toggleComplete = () => {
    updateTaskMutation.mutate({ completed: !task.completed });
  };

  const handleDelete = () => {
    deleteTaskMutation.mutate();
    setShowDeleteModal(false);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "border-urgent";
      case "high":
        return "border-high";
      case "medium":
        return "border-medium";
      case "low":
        return "border-gray-300";
      default:
        return "border-gray-300";
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "urgent":
        return (
          <Badge className="bg-urgent/10 text-urgent border-urgent/20">
            <TriangleAlert className="w-3 h-3 mr-1" />
            Urgent
          </Badge>
        );
      case "high":
        return (
          <Badge className="bg-high/10 text-high border-high/20">
            <Flag className="w-3 h-3 mr-1" />
            High
          </Badge>
        );
      case "medium":
        return (
          <Badge className="bg-medium/10 text-medium border-medium/20">
            Medium
          </Badge>
        );
      case "low":
        return (
          <Badge className="bg-gray-100 text-gray-600 border-gray-200">
            Low
          </Badge>
        );
      default:
        return null;
    }
  };

  const getButtonColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "border-urgent hover:bg-urgent";
      case "high":
        return "border-high hover:bg-high";
      case "medium":
        return "border-medium hover:bg-medium";
      case "low":
        return "border-gray-300 hover:bg-gray-300";
      default:
        return "border-gray-300 hover:bg-gray-300";
    }
  };

  const formatDueDate = (dueDate: Date) => {
    if (isToday(dueDate)) {
      return `Today, ${format(dueDate, "h:mm a")}`;
    } else if (isYesterday(dueDate)) {
      return `Yesterday, ${format(dueDate, "h:mm a")}`;
    } else {
      return format(dueDate, "MMM d, h:mm a");
    }
  };

  const isOverdue = task.dueDate && !task.completed && isPast(new Date(task.dueDate));

  return (
    <>
      <Card
        className={cn(
          "border-l-4 p-6 hover:shadow-md transition-all duration-200 transform hover:-translate-y-1",
          getPriorityColor(task.priority),
          task.completed && "opacity-75"
        )}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-4 flex-1">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleComplete}
              className={cn(
                "mt-1 w-6 h-6 p-0 rounded-full border-2 transition-all duration-200",
                getButtonColor(task.priority),
                task.completed && "bg-success border-success text-white"
              )}
              disabled={updateTaskMutation.isPending}
            >
              {task.completed && <Check className="w-3 h-3" />}
            </Button>
            
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2 flex-wrap gap-2">
                <h3
                  className={cn(
                    "font-semibold text-text-color",
                    task.completed && "line-through text-gray-500"
                  )}
                >
                  {task.title}
                </h3>
                {task.completed ? (
                  <Badge className="bg-success/10 text-success border-success/20">
                    <Check className="w-3 h-3 mr-1" />
                    Completed
                  </Badge>
                ) : (
                  getPriorityBadge(task.priority)
                )}
                {isOverdue && (
                  <Badge variant="destructive" className="bg-red-100 text-red-600">
                    Overdue
                  </Badge>
                )}
              </div>
              
              {task.description && (
                <p
                  className={cn(
                    "text-gray-600 text-sm mb-3",
                    task.completed && "line-through text-gray-500"
                  )}
                >
                  {task.description}
                </p>
              )}
              
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                {task.dueDate && (
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{formatDueDate(new Date(task.dueDate))}</span>
                  </div>
                )}
                {task.completed ? (
                  <div className="flex items-center">
                    <Check className="w-4 h-4 mr-2" />
                    <span>Completed {isToday(new Date(task.createdAt)) ? "today" : format(new Date(task.createdAt), "MMM d")}</span>
                  </div>
                ) : (
                  task.priority === "urgent" && (
                    <div className="flex items-center">
                      <Bell className="w-4 h-4 mr-2" />
                      <span>Reminder set</span>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 ml-4">
            {!task.completed && (
              <Button
                variant="ghost"
                size="sm"
                className="p-2 text-gray-400 hover:text-secondary transition-colors"
              >
                <Edit className="w-4 h-4" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowDeleteModal(true)}
              className="p-2 text-gray-400 hover:text-urgent transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>

      <DeleteConfirmationModal
        open={showDeleteModal}
        onOpenChange={setShowDeleteModal}
        onConfirm={handleDelete}
        isLoading={deleteTaskMutation.isPending}
      />
    </>
  );
}
