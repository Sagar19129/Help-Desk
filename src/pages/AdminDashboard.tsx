/**
 * AdminDashboard - Overview of all employees, IT persons, and tickets.
 * The admin can see everything but doesn't manage tickets directly.
 */

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import TicketCard from "@/components/TicketCard";
import { getCurrentUser, getAllUsers, getAllTickets } from "@/services/api";
import { User, Ticket } from "@/types/types";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [activeTab, setActiveTab] = useState<"employees" | "it" | "tickets">("employees");

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.role !== "admin") {
      navigate("/login");
      return;
    }
    setUser(currentUser);
    loadData();
  }, [navigate]);

  const loadData = async () => {
    // REPLACE THESE WITH BACKEND API calls
    const [allUsers, allTickets] = await Promise.all([
      getAllUsers(),
      getAllTickets(),
    ]);
    setUsers(allUsers);
    setTickets(allTickets);
  };

  const employees = users.filter((u) => u.role === "employee");
  const itPersons = users.filter((u) => u.role === "it");

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={user} />

      <main className="max-w-7xl mx-auto px-4 py-6">
        <h2 className="text-2xl font-bold text-foreground mb-6">Admin Dashboard</h2>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-card text-card-foreground rounded-lg border p-4 text-center shadow-sm">
            <p className="text-2xl font-bold">{employees.length}</p>
            <p className="text-sm text-muted-foreground">Employees</p>
          </div>
          <div className="bg-card text-card-foreground rounded-lg border p-4 text-center shadow-sm">
            <p className="text-2xl font-bold">{itPersons.length}</p>
            <p className="text-sm text-muted-foreground">IT Staff</p>
          </div>
          <div className="bg-card text-card-foreground rounded-lg border p-4 text-center shadow-sm">
            <p className="text-2xl font-bold">{tickets.length}</p>
            <p className="text-sm text-muted-foreground">Total Tickets</p>
          </div>
          <div className="bg-card text-card-foreground rounded-lg border p-4 text-center shadow-sm">
            <p className="text-2xl font-bold">
              {tickets.filter((t) => t.status === "Resolved").length}
            </p>
            <p className="text-sm text-muted-foreground">Resolved</p>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="flex gap-2 mb-6">
          {(["employees", "it", "tickets"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-accent"
              }`}
            >
              {tab === "employees" ? "Employees" : tab === "it" ? "IT Staff" : "All Tickets"}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "employees" && (
          <div className="bg-card rounded-lg border shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-3 font-medium text-muted-foreground">Name</th>
                  <th className="text-left p-3 font-medium text-muted-foreground">Employee ID</th>
                  <th className="text-left p-3 font-medium text-muted-foreground">Department</th>
                  <th className="text-left p-3 font-medium text-muted-foreground">Email</th>
                </tr>
              </thead>
              <tbody className="text-card-foreground">
                {employees.map((emp) => (
                  <tr key={emp.id} className="border-t">
                    <td className="p-3 font-medium">{emp.name}</td>
                    <td className="p-3 font-mono text-muted-foreground">{emp.employeeId}</td>
                    <td className="p-3">{emp.department}</td>
                    <td className="p-3 text-muted-foreground">{emp.email}</td>
                  </tr>
                ))}
                {employees.length === 0 && (
                  <tr>
                    <td colSpan={4} className="p-6 text-center text-muted-foreground">
                      No employees found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "it" && (
          <div className="bg-card rounded-lg border shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-3 font-medium text-muted-foreground">Name</th>
                  <th className="text-left p-3 font-medium text-muted-foreground">Staff ID</th>
                  <th className="text-left p-3 font-medium text-muted-foreground">Department</th>
                  <th className="text-left p-3 font-medium text-muted-foreground">Email</th>
                </tr>
              </thead>
              <tbody className="text-card-foreground">
                {itPersons.map((it) => (
                  <tr key={it.id} className="border-t">
                    <td className="p-3 font-medium">{it.name}</td>
                    <td className="p-3 font-mono text-muted-foreground">{it.employeeId}</td>
                    <td className="p-3">{it.department}</td>
                    <td className="p-3 text-muted-foreground">{it.email}</td>
                  </tr>
                ))}
                {itPersons.length === 0 && (
                  <tr>
                    <td colSpan={4} className="p-6 text-center text-muted-foreground">
                      No IT staff found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "tickets" && (
          <div>
            {tickets.length === 0 ? (
              <div className="bg-card rounded-lg border p-8 text-center shadow-sm">
                <p className="text-muted-foreground">No tickets yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tickets.map((ticket) => (
                  <TicketCard key={ticket.id} ticket={ticket} />
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
