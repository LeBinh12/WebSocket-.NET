import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Register", username, password);
        // navigate("/login");
    };

    return (
        <div className="flex items-center justify-center h-screen bg-gray-50">
            <form onSubmit={handleSubmit} className="bg-white p-10 rounded-xl shadow-md w-96">
                <h2 className="text-3xl font-bold mb-6 text-center">Register</h2>
                <input
                    type="text"
                    placeholder="Username"
                    className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Password"
                    className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button
                    type="submit"
                    className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold"
                >
                    Register
                </button>
                <p className="mt-4 text-center text-gray-500">
                    Already have an account? <span className="text-green-500 cursor-pointer" onClick={() => navigate("/login")}>Login</span>
                </p>
            </form>
        </div>
    );
};

export default Register;
