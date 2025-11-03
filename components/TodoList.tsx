"use client";

import { useState, useEffect } from "react";

/**
 * TodoList Component
 *
 * A to-do list with add, delete, completion, and priority functionality.
 * Uses localStorage for persistence across browser sessions.
 *
 * Future enhancements:
 * - Connect to Supabase or other backend for multi-device sync
 * - Add edit functionality
 * - Add AI-powered task suggestions
 * - Add due dates/scheduling
 */

export type Priority = "low" | "medium" | "high";

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
  priority: Priority;
  dueDate: string | null; // ISO date string
}

interface TodoListProps {
  todos: Todo[];
  onAddTodo: (todo: Todo) => void;
  onUpdateTodo: (id: number, updates: Partial<Todo>) => void;
  onDeleteTodo: (id: number) => void;
}

export default function TodoList({ todos, onAddTodo, onUpdateTodo, onDeleteTodo }: TodoListProps) {
  const [inputValue, setInputValue] = useState("");

  const handleAddTodo = () => {
    if (inputValue.trim() === "") return;

    const newTodo: Todo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
      priority: "medium", // Default priority
      dueDate: null, // No due date by default
    };

    onAddTodo(newTodo);
    setInputValue("");
  };

  const handleToggleTodo = (id: number, completed: boolean) => {
    onUpdateTodo(id, { completed });
  };

  const handleChangePriority = (id: number, priority: Priority) => {
    onUpdateTodo(id, { priority });
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleAddTodo();
    }
  };

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case "high":
        return "bg-red-100 dark:bg-red-900 border-red-500 text-red-700 dark:text-red-300";
      case "medium":
        return "bg-yellow-100 dark:bg-yellow-900 border-yellow-500 text-yellow-700 dark:text-yellow-300";
      case "low":
        return "bg-green-100 dark:bg-green-900 border-green-500 text-green-700 dark:text-green-300";
    }
  };

  const getPriorityBadgeColor = (priority: Priority) => {
    switch (priority) {
      case "high":
        return "bg-red-500 text-white";
      case "medium":
        return "bg-yellow-500 text-white";
      case "low":
        return "bg-green-500 text-white";
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100">
        Tasks
      </h2>

      {/* Add task input */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Add a new task..."
          className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        />
        <button
          onClick={handleAddTodo}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Add
        </button>
      </div>

      {/* Todo list */}
      <div className="space-y-2">
        {todos.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-8">
            No tasks yet. Add one to get started!
          </p>
        ) : (
          todos.map((todo) => (
            <div
              key={todo.id}
              className={`flex items-center gap-3 p-3 rounded-lg border-l-4 transition-colors ${getPriorityColor(
                todo.priority
              )}`}
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggleTodo(todo.id, !todo.completed)}
                className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer flex-shrink-0"
              />
              <span
                className={`flex-1 ${
                  todo.completed ? "line-through text-gray-400 dark:text-gray-500" : ""
                }`}
              >
                {todo.text}
              </span>

              {/* Priority Dropdown */}
              <select
                value={todo.priority}
                onChange={(e) =>
                  handleChangePriority(todo.id, e.target.value as Priority)
                }
                className={`px-2 py-1 rounded text-xs font-semibold cursor-pointer border-0 focus:ring-2 focus:ring-blue-500 ${getPriorityBadgeColor(
                  todo.priority
                )}`}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>

              <button
                onClick={() => onDeleteTodo(todo.id)}
                className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition-colors flex-shrink-0"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      {/* Future: AI suggestions will appear here */}
      {/* Example: "AI suggests: Break down 'Build app' into smaller tasks" */}
    </div>
  );
}
