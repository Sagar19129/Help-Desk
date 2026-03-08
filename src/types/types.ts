/**
 * types.ts - All TypeScript types/interfaces used in the app.
 * This file keeps our data shapes in one place for easy reference.
 */

// The three roles a user can have
export type UserRole = "employee" | "it" | "admin";

// Ticket priority levels
export type Priority = "Low" | "Medium" | "High" | "Critical";

// Ticket status as it moves through the workflow
export type TicketStatus = "Open" | "In Progress" | "Resolved";

// A user in our system
export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // In a real app, NEVER store passwords in the frontend!
  role: UserRole;
  department: string;
  employeeId: string;
}

// A support ticket raised by an employee
export interface Ticket {
  id: string;
  employeeName: string;
  employeeId: string;
  title: string;
  description: string;
  assetType: string;
  priority: Priority;
  status: TicketStatus;
  assignedTo: string | null;
  createdAt: string;
}
