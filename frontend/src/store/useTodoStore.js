import { create } from "zustand";
import toast from "react-hot-toast";

export const useTodoStore = create((set, get) => ({
  todos: [],
  isLoading: false,

  // Add a new todo
  addTodo: async (title, description = "") => {
    set({ isLoading: true });
    try {
      // For now, store in localStorage since no backend
      const newTodo = {
        id: Date.now().toString(),
        title,
        description,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      const updatedTodos = [...get().todos, newTodo];
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      set({ todos: updatedTodos });
      toast.success("Todo added!");
    } catch {
      toast.error("Failed to add todo");
    } finally {
      set({ isLoading: false });
    }
  },

  // Update a todo
  updateTodo: async (id, updates) => {
    set({ isLoading: true });
    try {
      const updatedTodos = get().todos.map(todo =>
        todo.id === id ? { ...todo, ...updates } : todo
      );
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      set({ todos: updatedTodos });
      toast.success("Todo updated!");
    } catch {
      toast.error("Failed to update todo");
    } finally {
      set({ isLoading: false });
    }
  },

  // Delete a todo
  deleteTodo: async (id) => {
    set({ isLoading: true });
    try {
      const updatedTodos = get().todos.filter(todo => todo.id !== id);
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      set({ todos: updatedTodos });
      toast.success("Todo deleted!");
    } catch {
      toast.error("Failed to delete todo");
    } finally {
      set({ isLoading: false });
    }
  },

  // Load todos from localStorage
  loadTodos: () => {
    try {
      const stored = localStorage.getItem("todos");
      if (stored) {
        set({ todos: JSON.parse(stored) });
      }
    } catch (error) {
      console.error("Failed to load todos:", error);
    }
  },

  // Toggle completion
  toggleTodo: async (id) => {
    const todo = get().todos.find(t => t.id === id);
    if (todo) {
      get().updateTodo(id, { completed: !todo.completed });
    }
  },
}));
