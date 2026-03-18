function TodoCard({ todo, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white/10 backdrop-blur-lg border border-white/20 p-5 rounded-xl cursor-pointer 
                 hover:scale-105 hover:shadow-2xl transition duration-300 group"
    >
      {/* Title */}
      <h3 className="text-white font-semibold text-lg mb-3 line-clamp-2 group-hover:text-blue-300 transition">
        {todo.title}
      </h3>

      {/* Status */}
      <div className="flex justify-between items-center">
        <span
          className={`text-xs px-3 py-1 rounded-full font-medium ${
            todo.completed
              ? "bg-green-500/80 text-white"
              : "bg-red-500/80 text-white"
          }`}
        >
          {todo.completed ? "Completed" : "Pending"}
        </span>

        {/* Arrow icon */}
        <span className="text-gray-400 group-hover:text-white transition">
          →
        </span>
      </div>
    </div>
  );
}

export default TodoCard;