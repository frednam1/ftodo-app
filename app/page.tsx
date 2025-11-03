"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import TodoList, { Todo } from "@/components/TodoList";
import WeeklyCalendar from "@/components/WeeklyCalendar";

/**
 * Main Page Component
 *
 * This is the home page of FocusFlow, featuring:
 * - Top navbar with branding
 * - Todo list with localStorage persistence
 * - Weekly calendar view with drag-and-drop task scheduling
 * - Responsive design
 *
 * Future integrations:
 * - AI-powered task prioritization and suggestions
 * - Backend connection to Supabase/Firebase for multi-device sync
 * - User authentication and multi-user support
 * - Real-time sync across devices
 * - Natural language task input (e.g., "Remind me to call John tomorrow at 3pm")
 */

const STORAGE_KEY = "focusflow_todos";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);

  // Load todos from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setTodos(JSON.parse(stored));
      } catch (error) {
        console.error("Failed to load todos:", error);
      }
    }
  }, []);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    if (todos.length >= 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    }
  }, [todos]);

  const handleUpdateTodo = (id: number, updates: Partial<Todo>) => {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, ...updates } : todo))
    );
  };

  const handleDeleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleAddTodo = (newTodo: Todo) => {
    setTodos([...todos, newTodo]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Todo List */}
          <div>
            <TodoList
              todos={todos}
              onAddTodo={handleAddTodo}
              onUpdateTodo={handleUpdateTodo}
              onDeleteTodo={handleDeleteTodo}
            />
          </div>

          {/* Weekly Calendar */}
          <div>
            <WeeklyCalendar todos={todos} onUpdateTodo={handleUpdateTodo} />
          </div>
        </div>

        {/* Future: Add AI assistant chat interface here */}
        {/* Future: Add analytics/insights section */}
      </main>
    </div>
  );
}
