import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!username || !email) {
      setError("All fields are required");
      return;
    }

    if (!email.includes("@")) {
      setError("Enter a valid email");
      return;
    }

    setError("");
    localStorage.setItem("user", JSON.stringify({ username, email }));
    navigate("/todos");
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gray-900 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-30 top-10 left-10"></div>
      <div className="absolute w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-30 bottom-10 right-10"></div>

      {/* Card */}
      <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 p-10 rounded-2xl shadow-2xl w-96 animate-fadeIn">
        
        <h2 className="text-3xl font-bold text-white text-center mb-2">
          Welcome 
        </h2>
        <p className="text-gray-300 text-center mb-8 text-sm">
          Sign in to continue to your dashboard
        </p>

        {/* Inputs */}
        <div className="space-y-5">
          
          <div className="flex items-center bg-white/20 rounded-lg px-3">
            <input
              type="text"
              placeholder="Username"
              className="w-full bg-transparent p-3 text-white placeholder-gray-300 focus:outline-none"
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="flex items-center bg-white/20 rounded-lg px-3">
            <input
              type="email"
              placeholder="Email"
              className="w-full bg-transparent p-3 text-white placeholder-gray-300 focus:outline-none"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        {/* Error */}
        {error && (
          <p className="text-red-400 text-sm mt-4 text-center">{error}</p>
        )}

        {/* Button */}
        <button
          onClick={handleLogin}
          className="w-full mt-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:opacity-90 hover:scale-[1.02] transition duration-300 shadow-lg"
        >
          Sign In
        </button>

       
       
      </div>
    </div>
  );
}

export default Login;