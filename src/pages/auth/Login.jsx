import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    if (email === "admin@ticket.com" && password === "admin123") {
      navigate("/admin/dashboard");
    }

    else if (email === "developer@ticket.com" && password === "dev123") {
      navigate("/developer/dashboard");
    }

    else {
      alert("Invalid credentials");
    }

  };

  return (
    <div className="flex items-center justify-center h-screen bg-green-50">

      <div className="bg-white p-8 rounded shadow w-96">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Ticket Portal Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="border w-full p-2 mb-4"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border w-full p-2 mb-4"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="bg-green-600 text-white w-full py-2 rounded"
        >
          Login
        </button>

      </div>
    </div>
  );
}

export default Login;