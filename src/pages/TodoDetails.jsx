import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function TodoDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [todo, setTodo] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => setTodo(data))
      .catch(() => setError("Something went wrong"));
  }, [id]);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-red-400">
        {error}
      </div>
    );
  }

  if (!todo) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-gray-300">
        Loading...
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gray-900 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20 top-10 left-10"></div>
      <div className="absolute w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-20 bottom-10 right-10"></div>

      {/* Card */}
      <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-2xl shadow-2xl w-96 animate-fadeIn text-white">
        
        <h2 className="text-2xl font-bold mb-6 text-center">
          Todo Details
        </h2>

        <div className="space-y-4 text-gray-200">
          <p>
            <span className="font-semibold text-white">ID:</span> {todo.id}
          </p>

          <p>
            <span className="font-semibold text-white">Title:</span> {todo.title}
          </p>

          <p>
            <span className="font-semibold text-white">Status:</span>{" "}
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                todo.completed
                  ? "bg-green-500/80 text-white"
                  : "bg-red-500/80 text-white"
              }`}
            >
              {todo.completed ? "Completed" : "Pending"}
            </span>
          </p>
        </div>

        {/* Back Button */}
        <button
          onClick={() => navigate("/todos")}
          className="mt-6 w-full bg-gradient-to-r from-blue-500 to-purple-600 py-3 rounded-lg font-semibold hover:scale-[1.02] transition duration-300"
        >
          ← Back to List
        </button>
      </div>
    </div>
  );
}

export default TodoDetail;


// ⭐ Add priority tags / categories

// 🔍 Search + filter UI