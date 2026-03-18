import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/LoginPage";
import TodoList from "./pages/Todolist";
import TodoDetail from "./pages/TodoDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/todos" element={<TodoList />} />
        <Route path="/todos/:id" element={<TodoDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;



// npx tailwindcss init -p


// index.css:
// @tailwind base;
// @tailwind components;
// @tailwind utilities;