import { useEffect, useState } from "react";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

export default function TodoApp() {
  const [todo, setTodo] = useState<string>("");
  const [todos, setTodos] = useState<Todo[]>([]);

  // Load saved todos
  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) {
      setTodos(JSON.parse(saved));
    }
  }, []);

  // Save todos
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Handle add
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!todo.trim()) return;
    const newTodo: Todo = { id: Date.now(), text: todo, completed: false };
    setTodos([...todos, newTodo]);
    setTodo("");
  };

  // Handle delete
  const handleDelete = (id: number) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  // Handle toggle complete
  const handleToggle = (id: number) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // Handle update text
  const handleUpdate = (id: number, newText: string) => {
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, text: newText } : t))
    );
  };

  const createdCount = todos.length;
  const finishedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="w-[450px] bg-slate-100 m-auto mt-10 rounded-2xl p-6 shadow-lg">
      <h1 className="text-3xl font-bold text-center text-teal-600 mb-4">
         Todo App
      </h1>

      {/* Add form */}
      <form className="flex gap-2 mb-4" onSubmit={handleSubmit}>
        <input
          type="text"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          placeholder="Enter a task..."
          className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
        />
        <button
          type="submit"
          className="bg-teal-500 hover:bg-teal-600 text-white px-4 rounded-lg"
        >
          Add
        </button>
      </form>

      {/* Counters */}
      <div className="flex justify-between text-sm text-gray-600 mb-3">
        <span>📝 Created: {createdCount}</span>
        <span>✔️ Finished: {finishedCount}</span>
      </div>

      {/* Todo list */}
      <div className="space-y-3">
        {todos.map((t) => (
          <div
            key={t.id}
            className="flex items-center justify-between bg-white p-3 rounded-lg shadow"
          >
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => handleToggle(t.id)}
                className="w-4 h-4"
              />
              <input
                type="text"
                value={t.text}
                onChange={(e) => handleUpdate(t.id, e.target.value)}
                className={`bg-transparent outline-none ${
                  t.completed ? "line-through text-gray-400" : "text-gray-800"
                }`}
              />
            </div>
            <button
              className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded"
              onClick={() => handleDelete(t.id)}
            >
              ✖
            </button>
          </div>
        ))}
        {todos.length === 0 && (
          <p className="text-center text-gray-400">No todos yet 🙌</p>
        )}
      </div>
    </div>
  );
}
