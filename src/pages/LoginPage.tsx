/**
 * LoginPage - Handles user login with User ID, password, and role selection.
 * Uses demo authentication via localStorage.
 *
 * HOW TO CONNECT TO BACKEND:
 * Replace the loginUser() call in handleLogin with your own API call.
 * Example: const response = await fetch('/api/auth/login', { method: 'POST', body: JSON.stringify({ userId, password, role }) })
 */

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "@/services/api";
import { UserRole } from "@/types/types";

const LoginPage = () => {
  const navigate = useNavigate();

  // --- Form State ---
  const [userId, setUserId] = useState("");       // User ID like EMP001, IT001, ADM001
  const [password, setPassword] = useState("");    // Password field
  const [role, setRole] = useState<UserRole>("employee"); // Selected role
  const [error, setError] = useState("");          // Error message to display
  const [loading, setLoading] = useState(false);   // Loading state for button

  // --- Handle Login ---
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // REPLACE THIS WITH BACKEND API: POST /api/auth/login
      // Send userId, password, and role to your backend
      const user = await loginUser(userId, password);

      // If no user found, show error
      if (!user) {
        setError("Invalid User ID or password");
        setLoading(false);
        return;
      }

      // Check if the selected role matches the user's actual role
      if (user.role !== role) {
        setError(
          `This account is not registered as ${
            role === "employee"
              ? "an Employee"
              : role === "it"
              ? "an IT Person"
              : "an Admin"
          }`
        );
        setLoading(false);
        return;
      }

      // Redirect to the correct dashboard based on role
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

        {/* --- Header --- */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground">🎫 IT Ticket Manager</h1>
          <p className="text-muted-foreground mt-2">Sign in to your account</p>
        </div>

        {/* --- Login Form --- */}
        <form
          onSubmit={handleLogin}
          className="bg-card text-card-foreground rounded-xl border p-6 shadow-sm space-y-5"
        >
          {/* Error Message */}
          {error && (
            <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md">
              {error}
            </div>
          )}

          {/* User ID Field */}
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-1">
              User ID
            </label>
            <input
              type="text"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              required
              placeholder="e.g. EMP001"
              className="w-full px-3 py-2.5 border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Any password (demo)"
              className="w-full px-3 py-2.5 border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          {/* Role Dropdown */}
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-1">
              Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="w-full px-3 py-2.5 border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="employee">Employee</option>
              <option value="it">IT Person</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-primary-foreground py-2.5 px-4 rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

          {/* Sign Up Link */}
          <p className="text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link to="/signup" className="text-primary font-medium hover:underline">
              Sign Up
            </Link>
          </p>
        </form>

        {/* --- Demo Credentials Help --- */}
        <div className="mt-6 bg-muted rounded-lg p-4 text-sm">
          <h3 className="font-semibold mb-2 text-foreground">Demo Accounts</h3>
          <div className="space-y-1 text-muted-foreground">
            <p><strong>Employee:</strong> EMP001 / password123</p>
            <p><strong>IT Person:</strong> IT001 / password123</p>
            <p><strong>Admin:</strong> ADM001 / password123</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
