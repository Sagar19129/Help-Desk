/**
 * Navbar - Top navigation bar shown on all dashboard pages.
 * Displays the app name, user info, and logout button.
 */

import { useNavigate } from "react-router-dom";
import { logoutUser } from "@/services/api";
import { User } from "@/types/types";

interface NavbarProps {
  user: User;
}

const Navbar = ({ user }: NavbarProps) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  // Map role to a readable label
  const roleLabel =
    user.role === "employee"
      ? "Employee"
      : user.role === "it"
      ? "IT Support"
      : "Admin";

  return (
    <nav className="bg-primary text-primary-foreground shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* App Title */}
        <h1 className="text-xl font-bold tracking-tight">🎫 IT Ticket Manager</h1>

        {/* User Info & Logout */}
        <div className="flex items-center gap-4">
          <span className="text-sm opacity-90">
            {user.name} ({roleLabel})
          </span>
          <button
            onClick={handleLogout}
            className="bg-primary-foreground text-primary px-3 py-1.5 rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
