import { useState, useEffect } from "react";
import { useTodoStore } from "../store/useTodoStore";
import { useChatStore } from "../store/useChatStore";
import { CheckSquare, Square, Plus, X, Edit2, Trash2, Share2 } from "lucide-react";
import toast from "react-hot-toast";

const TodoSidebar = ({ isOpen, onClose }) => {
  const { todos, addTodo, updateTodo, deleteTodo, toggleTodo, loadTodos, isLoading } = useTodoStore();
  const { selectedUser, sendMessage } = useChatStore();
  const [newTodoTitle, setNewTodoTitle] = useState("");
  const [newTodoDescription, setNewTodoDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!newTodoTitle.trim()) return;

    await addTodo(newTodoTitle.trim(), newTodoDescription.trim());
    setNewTodoTitle("");
    setNewTodoDescription("");
  };

  const handleEditTodo = (todo) => {
    setEditingId(todo.id);
    setEditTitle(todo.title);
    setEditDescription(todo.description || "");
  };

  const handleSaveEdit = async () => {
    if (!editTitle.trim()) return;

    await updateTodo(editingId, {
      title: editTitle.trim(),
      description: editDescription.trim(),
    });
    setEditingId(null);
    setEditTitle("");
    setEditDescription("");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditTitle("");
    setEditDescription("");
  };

  const handleShareTodo = async (todo) => {
    if (!selectedUser) {
      toast.error("Please select a chat to share the task");
      return;
    }

    try {
      const shareMessage = `📋 Task Shared: ${todo.title}${todo.description ? `\n${todo.description}` : ''}`;
      await sendMessage({ text: shareMessage });
      toast.success("Task shared successfully!");
    } catch {
      toast.error("Failed to share task");
    }
  };

  const pendingTodos = todos.filter(todo => !todo.completed);
  const completedTodos = todos.filter(todo => todo.completed);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex">
      <div className="ml-auto w-80 md:w-96 h-full bg-base-100 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-base-300 bg-gradient-to-r from-primary to-secondary">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">MyTask</h2>
            <button
              onClick={onClose}
              className="btn btn-ghost btn-sm text-white hover:bg-white/20"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Add Todo Form */}
        <div className="p-6 border-b border-base-300">
          <form onSubmit={handleAddTodo} className="space-y-4">
            <input
              type="text"
              placeholder="Task title..."
              value={newTodoTitle}
              onChange={(e) => setNewTodoTitle(e.target.value)}
              className="input input-bordered w-full"
              disabled={isLoading}
            />
            <textarea
              placeholder="Description (optional)..."
              value={newTodoDescription}
              onChange={(e) => setNewTodoDescription(e.target.value)}
              className="textarea textarea-bordered w-full resize-none"
              rows={2}
              disabled={isLoading}
            />
            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={isLoading || !newTodoTitle.trim()}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Task
            </button>
          </form>
        </div>

        {/* Todo List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Pending Tasks */}
          {pendingTodos.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-4 text-base-content">
                Pending ({pendingTodos.length})
              </h3>
              <div className="space-y-3">
                {pendingTodos.map((todo) => (
                  <div key={todo.id} className="bg-base-200 rounded-lg p-4">
                    {editingId === todo.id ? (
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          className="input input-bordered w-full"
                        />
                        <textarea
                          value={editDescription}
                          onChange={(e) => setEditDescription(e.target.value)}
                          className="textarea textarea-bordered w-full resize-none"
                          rows={2}
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={handleSaveEdit}
                            className="btn btn-primary btn-sm flex-1"
                          >
                            Save
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="btn btn-ghost btn-sm"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start gap-3">
                        <button
                          onClick={() => toggleTodo(todo.id)}
                          className="mt-1 text-primary hover:scale-110 transition-transform"
                        >
                          <Square className="w-5 h-5" />
                        </button>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-base-content break-words">
                            {todo.title}
                          </h4>
                          {todo.description && (
                            <p className="text-sm text-base-content/70 mt-1 break-words">
                              {todo.description}
                            </p>
                          )}
                          <p className="text-xs text-base-content/50 mt-2">
                            {new Date(todo.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex gap-1">
                          <button
                            onClick={() => handleShareTodo(todo)}
                            className="btn btn-ghost btn-xs text-base-content/60 hover:text-secondary"
                            title="Share task"
                          >
                            <Share2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleEditTodo(todo)}
                            className="btn btn-ghost btn-xs text-base-content/60 hover:text-primary"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteTodo(todo.id)}
                            className="btn btn-ghost btn-xs text-base-content/60 hover:text-error"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Completed Tasks */}
          {completedTodos.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-4 text-base-content/70">
                Completed ({completedTodos.length})
              </h3>
              <div className="space-y-3">
                {completedTodos.map((todo) => (
                  <div key={todo.id} className="bg-base-200/50 rounded-lg p-4 opacity-75">
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => toggleTodo(todo.id)}
                        className="mt-1 text-success hover:scale-110 transition-transform"
                      >
                        <CheckSquare className="w-5 h-5" />
                      </button>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-base-content/70 line-through break-words">
                          {todo.title}
                        </h4>
                        {todo.description && (
                          <p className="text-sm text-base-content/50 mt-1 break-words">
                            {todo.description}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => deleteTodo(todo.id)}
                        className="btn btn-ghost btn-xs text-base-content/40 hover:text-error"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {todos.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-base-300 flex items-center justify-center">
                <CheckSquare className="w-8 h-8 text-base-content/30" />
              </div>
              <p className="text-base-content/60">No tasks yet</p>
              <p className="text-sm text-base-content/40 mt-1">Add your first task above</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TodoSidebar;
