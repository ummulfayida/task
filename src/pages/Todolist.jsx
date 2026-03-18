import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TodoCard from "../components/TodoCard";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((res) => res.json())
      .then((data) => {
        setTodos(data.slice(0, 20));
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold"> Todo Dashboard</h1>

        <button
          onClick={() => {
            localStorage.removeItem("user");
            navigate("/");
          }}
          className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="flex justify-center items-center h-64 text-gray-400">
          Loading todos...
        </div>
      ) : (
        /* Grid Layout */
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {todos.map((todo) => (
            <TodoCard
              key={todo.id}
              todo={todo}
              onClick={() => navigate(`/todos/${todo.id}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default TodoList;