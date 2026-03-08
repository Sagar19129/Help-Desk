/**
 * LoginPage - Handles user login with email and password.
 * Uses demo authentication via localStorage.
 */

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "@/services/api";
import { UserRole } from "@/types/types";

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("employee");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // REPLACE THIS WITH BACKEND API call
      const user = await loginUser(email, password);

      if (!user) {
        setError("Invalid email or password");
        setLoading(false);
        return;
      }

      // Check if the selected role matches the user's actual role
      if (user.role !== role) {
        setError(`This account is not registered as ${role === "employee" ? "an Employee" : role === "it" ? "an IT Person" : "an Admin"}`);
        setLoading(false);
        return;
      }

      // Redirect based on user role
      if (user.role === "employee") navigate("/employee-dashboard");
      else if (user.role === "it") navigate("/it-dashboard");
      else if (user.role === "admin") navigate("/admin-dashboard");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground">🎫 IT Ticket Manager</h1>
          <p className="text-muted-foreground mt-2">Sign in to your account</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="bg-card text-card-foreground rounded-lg border p-6 shadow-sm space-y-4">
          {error && (
            <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md">
              {error}
            </div>
          )}

          {/* Role Selector */}
          <div>
            <label className="block text-sm font-medium mb-2">Login as</label>
            <div className="grid grid-cols-3 gap-2">
              {([
                { value: "employee" as UserRole, label: "👤 Employee" },
                { value: "it" as UserRole, label: "🛠️ IT Person" },
                { value: "admin" as UserRole, label: "🔑 Admin" },
              ]).map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setRole(option.value)}
                  className={`py-2 px-3 rounded-md text-sm font-medium border transition-colors ${
                    role === option.value
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-foreground border-border hover:bg-accent"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@company.com"
              className="w-full px-3 py-2 border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
              className="w-full px-3 py-2 border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-md font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

          <p className="text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link to="/signup" className="text-primary font-medium hover:underline">
              Sign Up
            </Link>
          </p>
        </form>

        {/* Demo credentials */}
        <div className="mt-6 bg-muted rounded-lg p-4 text-sm">
          <h3 className="font-semibold mb-2 text-foreground">Demo Accounts</h3>
          <div className="space-y-1 text-muted-foreground">
            <p><strong>Employee:</strong> alice@company.com / password123</p>
            <p><strong>IT Support:</strong> charlie@company.com / password123</p>
            <p><strong>Admin:</strong> admin@company.com / password123</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
