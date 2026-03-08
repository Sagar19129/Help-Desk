/**
 * EmployeeDashboard - Shows employee profile and allows raising tickets.
 * Also displays a list of the employee's own tickets.
 */

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import TicketForm from "@/components/TicketForm";
import TicketCard from "@/components/TicketCard";
import { getCurrentUser, createTicket, getTicketsByEmployee } from "@/services/api";
import { User, Ticket } from "@/types/types";

const EmployeeDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load user and their tickets on mount
  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.role !== "employee") {
      navigate("/login");
      return;
    }
    setUser(currentUser);
    loadTickets(currentUser.employeeId);
  }, [navigate]);

  const loadTickets = async (employeeId: string) => {
    // REPLACE THIS WITH BACKEND API call
    const data = await getTicketsByEmployee(employeeId);
    setTickets(data);
  };

  const handleSubmitTicket = async (formData: {
    title: string;
    description: string;
    assetType: string;
    priority: "Low" | "Medium" | "High" | "Critical";
  }) => {
    if (!user) return;
    setIsSubmitting(true);

    try {
      // REPLACE THIS WITH BACKEND API call
      await createTicket({
        ...formData,
        employeeName: user.name,
        employeeId: user.employeeId,
      });
      await loadTickets(user.employeeId);
    } catch (err) {
      console.error("Failed to create ticket:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={user} />

      <main className="max-w-7xl mx-auto px-4 py-6">
        <h2 className="text-2xl font-bold text-foreground mb-6">Employee Dashboard</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column: Profile + Form */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <div className="bg-card text-card-foreground rounded-lg border p-6 shadow-sm">
              <h3 className="text-lg font-semibold mb-4">My Profile</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Name</span>
                  <span className="font-medium">{user.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Employee ID</span>
                  <span className="font-medium">{user.employeeId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Department</span>
                  <span className="font-medium">{user.department}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email</span>
                  <span className="font-medium">{user.email}</span>
                </div>
              </div>
            </div>

            {/* Ticket Form */}
            <TicketForm onSubmit={handleSubmitTicket} isSubmitting={isSubmitting} />
          </div>

          {/* Right column: My Tickets */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-semibold mb-4">
              My Tickets ({tickets.length})
            </h3>
            {tickets.length === 0 ? (
              <div className="bg-card text-card-foreground rounded-lg border p-8 text-center shadow-sm">
                <p className="text-muted-foreground">
                  No tickets yet. Raise one using the form on the left!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tickets.map((ticket) => (
                  <TicketCard key={ticket.id} ticket={ticket} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default EmployeeDashboard;
