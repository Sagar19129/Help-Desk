/**
 * TicketCard - Displays a single ticket's information.
 * Used in both IT Dashboard (with action buttons) and Employee Dashboard (read-only).
 */

import { Ticket } from "@/types/types";

interface TicketCardProps {
  ticket: Ticket;
  /** If provided, shows "Assign to me" button */
  onAssign?: (ticketId: string) => void;
  /** If provided, shows "Resolve" button */
  onResolve?: (ticketId: string) => void;
}

const TicketCard = ({ ticket, onAssign, onResolve }: TicketCardProps) => {
  // Pick a color for the status badge
  const statusColor =
    ticket.status === "Open"
      ? "bg-warning text-warning-foreground"
      : ticket.status === "In Progress"
      ? "bg-primary text-primary-foreground"
      : "bg-success text-success-foreground";

  // Pick a color for the priority badge
  const priorityColor =
    ticket.priority === "Critical"
      ? "bg-destructive text-destructive-foreground"
      : ticket.priority === "High"
      ? "bg-warning text-warning-foreground"
      : ticket.priority === "Medium"
      ? "bg-primary/80 text-primary-foreground"
      : "bg-muted text-muted-foreground";

  return (
    <div className="bg-card text-card-foreground rounded-lg border p-4 shadow-sm">
      {/* Header row: Ticket ID + Status */}
      <div className="flex items-center justify-between mb-2">
        <span className="font-mono text-sm text-muted-foreground">
          {ticket.id}
        </span>
        <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColor}`}>
          {ticket.status}
        </span>
      </div>

      {/* Title */}
      <h3 className="font-semibold text-base mb-1">{ticket.title}</h3>

      {/* Description */}
      <p className="text-sm text-muted-foreground mb-3">{ticket.description}</p>

      {/* Details grid */}
      <div className="grid grid-cols-2 gap-2 text-sm mb-3">
        <div>
          <span className="text-muted-foreground">Employee: </span>
          <span className="font-medium">{ticket.employeeName}</span>
        </div>
        <div>
          <span className="text-muted-foreground">Asset: </span>
          <span className="font-medium">{ticket.assetType}</span>
        </div>
        <div>
          <span className="text-muted-foreground">Priority: </span>
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${priorityColor}`}>
            {ticket.priority}
          </span>
        </div>
        <div>
          <span className="text-muted-foreground">Assigned: </span>
          <span className="font-medium">{ticket.assignedTo || "Unassigned"}</span>
        </div>
      </div>

      {/* Date */}
      <p className="text-xs text-muted-foreground mb-3">
        Created: {new Date(ticket.createdAt).toLocaleDateString()}
      </p>

      {/* Action buttons (only shown when handlers are provided) */}
      {(onAssign || onResolve) && ticket.status !== "Resolved" && (
        <div className="flex gap-2">
          {onAssign && ticket.status === "Open" && (
            <button
              onClick={() => onAssign(ticket.id)}
              className="flex-1 bg-primary text-primary-foreground py-1.5 px-3 rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Assign to me
            </button>
          )}
          {onResolve && ticket.status === "In Progress" && (
            <button
              onClick={() => onResolve(ticket.id)}
              className="flex-1 bg-success text-success-foreground py-1.5 px-3 rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Resolve
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default TicketCard;
