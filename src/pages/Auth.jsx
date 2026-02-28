//Signup & Login Page
import { useState, useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";

const Auth = () => {
  const { login } = useContext(ShopContext);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => setIsLoginForm(true);
  const handleSignup = () => setIsLoginForm(false);

  const handleLoggedin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
    login();
    navigate("/");
  };

  return (
<div className=" mt-24 mb-24 flex items-center justify-center px-4">
      {!isLoggedIn && (isLoginForm ? (
        <form
          onSubmit={handleLoggedin}
          className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg flex flex-col gap-5"
        >
          <h1 className="text-2xl font-bold text-center mb-4">SignIn</h1>
          <input
            value={email}
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter Your Email"
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            required
          />
          <input
            value={password}
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            required
          />
          <button
            type="submit"
            className="bg-black text-white py-2 rounded-md font-semibold hover:bg-gray-800 transition"
          >
            Login
          </button>
          <p className="text-center text-sm text-gray-600">
            Don't have an account?{" "}
            <span
              onClick={handleSignup}
              className="text-black font-semibold cursor-pointer hover:underline"
            >
              Create Account
            </span>
          </p>
        </form>
      ) : (
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg flex flex-col gap-5"
        >
          <h1 className="text-2xl font-bold text-center mb-4">Signup</h1>
          <input
            value={username}
            type="text"
            onChange={(e) => setUserName(e.target.value)}
            placeholder="Enter your username"
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            required
          />
          <input
            value={email}
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            required
          />
          <input
            value={password}
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            required
          />
          <button
            type="submit"
            className="bg-black text-white py-2 rounded-md font-semibold hover:bg-gray-800 transition"
          >
            Signup
          </button>
          <p className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <span
              onClick={handleLogin}
              className="text-black font-semibold cursor-pointer hover:underline"
            >
              Login
            </span>
          </p>
        </form>
      ))}
    </div>
  );
};

export default Auth;