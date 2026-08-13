import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";

const Signup = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        mail: "",
        pwd: ""
    });

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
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
        setMessage("");

        if (!formData.name || !formData.mail || !formData.pwd) {
            setError("All fields are required");
            return;
        }

        try {
            setLoading(true);

            const response = await api.post(
                "/register",
                formData
            );

            setMessage(
                response.data?.message ||
                "Registration successful"
            );

            setTimeout(() => {
                navigate("/login");
            }, 1000);

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Registration failed"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-8">

            <div className="w-full max-w-md">

                {/* Signup Card */}
                <div className="bg-white rounded-2xl shadow-2xl p-8">

                    {/* Header */}
                    <div className="text-center mb-8">

                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-600">
                            <span className="text-2xl font-bold text-white">
                                AI
                            </span>
                        </div>

                        <h1 className="text-3xl font-bold text-slate-900">
                            Create Account
                        </h1>

                        <p className="mt-2 text-sm text-slate-500">
                            Create your account to start building your AI roadmap
                        </p>

                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Name */}
                        <div>
                            <label
                                htmlFor="name"
                                className="mb-2 block text-sm font-medium text-slate-700"
                            >
                                Name
                            </label>

                            <input
                                id="name"
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />
                        </div>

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

                        {/* Error Message */}
                        {error && (
                            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3">
                                <p className="text-sm font-medium text-red-600">
                                    {error}
                                </p>
                            </div>
                        )}

                        {/* Success Message */}
                        {message && (
                            <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3">
                                <p className="text-sm font-medium text-green-600">
                                    {message}
                                </p>
                            </div>
                        )}

                        {/* Signup Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading
                                ? "Creating account..."
                                : "Sign Up"
                            }
                        </button>

                    </form>

                    {/* Login Section */}
                    <div className="mt-7 border-t border-slate-200 pt-6 text-center">

                        <p className="text-sm text-slate-500">
                            Already have an account?
                        </p>

                        <button
                            onClick={() => navigate("/login")}
                            className="mt-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700 hover:underline"
                        >
                            Login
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

export default Signup;