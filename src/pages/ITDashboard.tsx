/**
 * ITDashboard - Shows all tickets for IT support staff.
 * IT persons can assign tickets to themselves and resolve them.
 */

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import TicketCard from "@/components/TicketCard";
import { getCurrentUser, getAllTickets, assignTicket, resolveTicket } from "@/services/api";
import { User, Ticket } from "@/types/types";

const ITDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [filter, setFilter] = useState<"all" | "open" | "in-progress" | "resolved">("all");

  // Load user and tickets on mount
  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.role !== "it") {
      navigate("/login");
      return;
    }
    setUser(currentUser);
    loadTickets();
  }, [navigate]);

  const loadTickets = async () => {
    // REPLACE THIS WITH BACKEND API call
    const data = await getAllTickets();
    setTickets(data);
  };

  const handleAssign = async (ticketId: string) => {
    if (!user) return;
    try {
      // REPLACE THIS WITH BACKEND API call
      await assignTicket(ticketId, user.name);
      await loadTickets();
    } catch (err) {
      console.error("Failed to assign ticket:", err);
    }
  };

  const handleResolve = async (ticketId: string) => {
    try {
      // REPLACE THIS WITH BACKEND API call
      await resolveTicket(ticketId);
      await loadTickets();
    } catch (err) {
      console.error("Failed to resolve ticket:", err);
    }
  };

  // Filter tickets based on selected filter
  const filteredTickets = tickets.filter((t) => {
    if (filter === "all") return true;
    if (filter === "open") return t.status === "Open";
    if (filter === "in-progress") return t.status === "In Progress";
    if (filter === "resolved") return t.status === "Resolved";
    return true;
  });

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={user} />

      <main className="max-w-7xl mx-auto px-4 py-6">
        <h2 className="text-2xl font-bold text-foreground mb-6">IT Support Dashboard</h2>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Total", count: tickets.length, active: filter === "all", value: "all" as const },
            { label: "Open", count: tickets.filter((t) => t.status === "Open").length, active: filter === "open", value: "open" as const },
            { label: "In Progress", count: tickets.filter((t) => t.status === "In Progress").length, active: filter === "in-progress", value: "in-progress" as const },
            { label: "Resolved", count: tickets.filter((t) => t.status === "Resolved").length, active: filter === "resolved", value: "resolved" as const },
          ].map((stat) => (
            <button
              key={stat.value}
              onClick={() => setFilter(stat.value)}
              className={`rounded-lg border p-4 text-center transition-colors ${
                stat.active
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-card-foreground hover:bg-accent"
              }`}
            >
              <p className="text-2xl font-bold">{stat.count}</p>
              <p className="text-sm opacity-80">{stat.label}</p>
            </button>
          ))}
        </div>

        {/* Tickets list */}
        {filteredTickets.length === 0 ? (
          <div className="bg-card text-card-foreground rounded-lg border p-8 text-center shadow-sm">
            <p className="text-muted-foreground">No tickets found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTickets.map((ticket) => (
              <TicketCard
                key={ticket.id}
                ticket={ticket}
                onAssign={handleAssign}
                onResolve={handleResolve}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default ITDashboard;
