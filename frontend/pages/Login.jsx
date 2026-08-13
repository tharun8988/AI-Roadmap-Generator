import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import { useAuth } from "../context/AuthContext";

const Login = () => {

    const { checkAuth } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        mail: "",
        pwd: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        if (!formData.mail || !formData.pwd) {
            setError("Email and password are required");
            return;
        }

        try {
            setLoading(true);

            // 1. Login
            await api.post(
                "/auth",
                formData
            );

            console.log("Login successful");

            // 2. Get current user
            await checkAuth();

            // 3. Go to dashboard
            navigate("/dashboard");

        } catch (err) {

            console.error("Login error:", err);

            setError(
                err.response?.data?.message ||
                "Login failed"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">

            <div className="w-full max-w-md">

                {/* Login Card */}
                <div className="bg-white rounded-2xl shadow-2xl p-8">

                    {/* Header */}
                    <div className="text-center mb-8">

                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-600">
                            <span className="text-2xl font-bold text-white">
                                AI
                            </span>
                        </div>

                        <h1 className="text-3xl font-bold text-slate-900">
                            Welcome Back
                        </h1>

                        <p className="mt-2 text-sm text-slate-500">
                            Login to continue to your AI Roadmap
                        </p>

                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="mail"
                                className="mb-2 block text-sm font-medium text-slate-700"
                            >
                                Email
                            </label>

                            <input
                                id="mail"
                                type="email"
                                name="mail"
                                value={formData.mail}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="pwd"
                                className="mb-2 block text-sm font-medium text-slate-700"
                            >
                                Password
                            </label>

                            <input
                                id="pwd"
                                type="password"
                                name="pwd"
                                value={formData.pwd}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />
                        </div>

                        {/* Error */}
                        {error && (
                            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3">
                                <p className="text-sm font-medium text-red-600">
                                    {error}
                                </p>
                            </div>
                        )}

                        {/* Login Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>

                    </form>

                    {/* Signup */}
                    <div className="mt-7 border-t border-slate-200 pt-6 text-center">

                        <p className="text-sm text-slate-500">
                            Don't have an account?
                        </p>

                        <button
                            onClick={() => navigate("/signup")}
                            className="mt-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700 hover:underline"
                        >
                            Create Account
                        </button>

                    </div>

                </div>

                {/* Footer */}
                <p className="mt-6 text-center text-xs text-slate-500">
                    AI Roadmap Generator
                </p>

            </div>

        </div>
    );
};

export default Login;