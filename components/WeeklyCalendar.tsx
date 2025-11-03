"use client";

import { useState } from "react";
import { Todo, Priority } from "./TodoList";

/**
 * WeeklyCalendar Component
 *
 * A modern weekly calendar view with drag-and-drop task scheduling.
 * Shows tasks organized by day of the week.
 *
 * Features:
 * - Drag and drop tasks between days
 * - Beautiful modern design with glass-morphism effects
 * - Color-coded priority indicators
 * - Week navigation
 */

interface WeeklyCalendarProps {
  todos: Todo[];
  onUpdateTodo: (id: number, updates: Partial<Todo>) => void;
}

export default function WeeklyCalendar({ todos, onUpdateTodo }: WeeklyCalendarProps) {
  const [currentWeekStart, setCurrentWeekStart] = useState(() => {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const diff = dayOfWeek === 0 ? -6 : 1 - dayOfWeek; // Start on Monday
    const monday = new Date(today);
    monday.setDate(today.getDate() + diff);
    monday.setHours(0, 0, 0, 0);
    return monday;
  });

  const [draggedTask, setDraggedTask] = useState<Todo | null>(null);

  // Generate the 7 days of the current week
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(currentWeekStart);
    date.setDate(currentWeekStart.getDate() + i);
    return date;
  });

  const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  const goToPreviousWeek = () => {
    const newDate = new Date(currentWeekStart);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentWeekStart(newDate);
  };

  const goToNextWeek = () => {
    const newDate = new Date(currentWeekStart);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentWeekStart(newDate);
  };

  const goToCurrentWeek = () => {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const diff = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const monday = new Date(today);
    monday.setDate(today.getDate() + diff);
    monday.setHours(0, 0, 0, 0);
    setCurrentWeekStart(monday);
  };

  const formatDateKey = (date: Date): string => {
    return date.toISOString().split("T")[0];
  };

  const getTasksForDay = (date: Date): Todo[] => {
    const dateKey = formatDateKey(date);
    return todos.filter((todo) => todo.dueDate === dateKey);
  };

  const isToday = (date: Date): boolean => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case "high":
        return "border-l-red-500 bg-red-50 dark:bg-red-900/20";
      case "medium":
        return "border-l-yellow-500 bg-yellow-50 dark:bg-yellow-900/20";
      case "low":
        return "border-l-green-500 bg-green-50 dark:bg-green-900/20";
    }
  };

  const handleDragStart = (e: React.DragEvent, task: Todo) => {
    setDraggedTask(task);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e: React.DragEvent, targetDate: Date) => {
    e.preventDefault();
    if (draggedTask) {
      const dateKey = formatDateKey(targetDate);
      onUpdateTodo(draggedTask.id, { dueDate: dateKey });
      setDraggedTask(null);
    }
  };

  const handleDragEnd = () => {
    setDraggedTask(null);
  };

  const getMonthYearDisplay = () => {
    const endDate = new Date(currentWeekStart);
    endDate.setDate(endDate.getDate() + 6);

    const startMonth = currentWeekStart.toLocaleString("default", { month: "short" });
    const endMonth = endDate.toLocaleString("default", { month: "short" });
    const year = currentWeekStart.getFullYear();

    if (startMonth === endMonth) {
      return `${startMonth} ${year}`;
    }
    return `${startMonth} - ${endMonth} ${year}`;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            Weekly Schedule
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {getMonthYearDisplay()}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={goToPreviousWeek}
            className="px-3 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            ← Prev
          </button>
          <button
            onClick={goToCurrentWeek}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
          >
            This Week
          </button>
          <button
            onClick={goToNextWeek}
            className="px-3 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            Next →
          </button>
        </div>
      </div>

      {/* Week Grid */}
      <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
        {weekDays.map((date, index) => {
          const dayTasks = getTasksForDay(date);
          const today = isToday(date);

          return (
            <div
              key={index}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, date)}
              className={`
                min-h-[200px] rounded-lg p-3 border-2 transition-all
                ${
                  today
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-900/10"
                    : "border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50"
                }
                hover:border-blue-300 dark:hover:border-blue-600
              `}
            >
              {/* Day Header */}
              <div className="mb-3 pb-2 border-b border-gray-200 dark:border-gray-700">
                <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">
                  {dayNames[index]}
                </div>
                <div
                  className={`text-lg font-bold ${
                    today
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-gray-800 dark:text-gray-200"
                  }`}
                >
                  {date.getDate()}
                </div>
              </div>

              {/* Tasks for this day */}
              <div className="space-y-2">
                {dayTasks.length === 0 ? (
                  <p className="text-xs text-gray-400 dark:text-gray-600 text-center py-4">
                    No tasks
                  </p>
                ) : (
                  dayTasks.map((task) => (
                    <div
                      key={task.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, task)}
                      onDragEnd={handleDragEnd}
                      className={`
                        p-2 rounded border-l-4 cursor-move
                        ${getPriorityColor(task.priority)}
                        hover:shadow-md transition-shadow
                        ${task.completed ? "opacity-60" : ""}
                        ${draggedTask?.id === task.id ? "opacity-30" : ""}
                      `}
                    >
                      <div className="flex items-start gap-2">
                        <input
                          type="checkbox"
                          checked={task.completed}
                          onChange={() => onUpdateTodo(task.id, { completed: !task.completed })}
                          className="mt-0.5 cursor-pointer"
                          onClick={(e) => e.stopPropagation()}
                        />
                        <span
                          className={`text-xs flex-1 ${
                            task.completed
                              ? "line-through text-gray-400 dark:text-gray-600"
                              : "text-gray-700 dark:text-gray-300"
                          }`}
                        >
                          {task.text}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 text-xs text-gray-500 dark:text-gray-400 text-center">
        💡 Drag and drop tasks between days to reschedule them
      </div>
    </div>
  );
}
