/**
 * api.ts - Service layer for all data operations.
 *
 * Currently uses localStorage for demo purposes.
 * Each function has a comment showing where to REPLACE with a real backend API call.
 *
 * In production, replace localStorage calls with fetch() to your backend.
 */

import { User, Ticket, UserRole } from "@/types/types";

// ============================================================
// DEMO DATA - Pre-populated users for testing
// ============================================================
const DEMO_USERS: User[] = [
  {
    id: "u1",
    name: "Alice Johnson",
    email: "alice@company.com",
    password: "password123",
    role: "employee",
    department: "Marketing",
    employeeId: "EMP001",
  },
  {
    id: "u2",
    name: "Bob Smith",
    email: "bob@company.com",
    password: "password123",
    role: "employee",
    department: "Finance",
    employeeId: "EMP002",
  },
  {
    id: "u3",
    name: "Charlie IT",
    email: "charlie@company.com",
    password: "password123",
    role: "it",
    department: "IT Support",
    employeeId: "IT001",
  },
  {
    id: "u4",
    name: "Diana Admin",
    email: "admin@company.com",
    password: "password123",
    role: "admin",
    department: "Administration",
    employeeId: "ADM001",
  },
];

// Initialize demo data in localStorage if not present
function initializeDemoData() {
  if (!localStorage.getItem("users")) {
    localStorage.setItem("users", JSON.stringify(DEMO_USERS));
  }
  if (!localStorage.getItem("tickets")) {
    localStorage.setItem("tickets", JSON.stringify([]));
  }
}

// Run on import
initializeDemoData();

// ============================================================
// AUTH FUNCTIONS
// ============================================================

/**
 * Login a user by User ID (e.g. EMP001) and password.
 * REPLACE THIS WITH BACKEND API: POST /api/auth/login
 */
export async function loginUser(
  userId: string,
  password: string
): Promise<User | null> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");
  // Find user by employeeId (case-insensitive) and password
  const user = users.find(
    (u) => u.employeeId.toLowerCase() === userId.toLowerCase() && u.password === password
  );

  if (user) {
    // Store the logged-in user in localStorage (acts as a session)
    localStorage.setItem("currentUser", JSON.stringify(user));
    return user;
  }

  return null;
}

/**
 * Sign up a new user.
 * REPLACE THIS WITH BACKEND API: POST /api/auth/signup
 */
export async function signupUser(
  name: string,
  email: string,
  password: string,
  role: UserRole,
  department: string
): Promise<User> {
  await new Promise((resolve) => setTimeout(resolve, 300));

  const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");

  // Check if email already exists
  if (users.find((u) => u.email === email)) {
    throw new Error("Email already registered");
  }

  const newUser: User = {
    id: "u" + Date.now(),
    name,
    email,
    password,
    role,
    department,
    employeeId:
      role === "it"
        ? "IT" + String(users.filter((u) => u.role === "it").length + 2).padStart(3, "0")
        : role === "admin"
        ? "ADM" + String(users.filter((u) => u.role === "admin").length + 2).padStart(3, "0")
        : "EMP" + String(users.filter((u) => u.role === "employee").length + 3).padStart(3, "0"),
  };

  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(newUser));

  return newUser;
}

/**
 * Get the currently logged-in user.
 * REPLACE THIS WITH BACKEND API: GET /api/auth/me
 */
export function getCurrentUser(): User | null {
  const data = localStorage.getItem("currentUser");
  return data ? JSON.parse(data) : null;
}

/**
 * Log out the current user.
 * REPLACE THIS WITH BACKEND API: POST /api/auth/logout
 */
export function logoutUser(): void {
  localStorage.removeItem("currentUser");
}

// ============================================================
// TICKET FUNCTIONS
// ============================================================

/**
 * Create a new ticket.
 * REPLACE THIS WITH BACKEND API: POST /api/tickets
 */
export async function createTicket(
  ticketData: Omit<Ticket, "id" | "status" | "assignedTo" | "createdAt">
): Promise<Ticket> {
  await new Promise((resolve) => setTimeout(resolve, 300));

  const tickets: Ticket[] = JSON.parse(
    localStorage.getItem("tickets") || "[]"
  );

  const newTicket: Ticket = {
    ...ticketData,
    id: "TKT-" + String(tickets.length + 1).padStart(4, "0"),
    status: "Open",
    assignedTo: null,
    createdAt: new Date().toISOString(),
  };

  tickets.push(newTicket);
  localStorage.setItem("tickets", JSON.stringify(tickets));

  return newTicket;
}

/**
 * Get all tickets.
 * REPLACE THIS WITH BACKEND API: GET /api/tickets
 */
export async function getAllTickets(): Promise<Ticket[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return JSON.parse(localStorage.getItem("tickets") || "[]");
}

/**
 * Get tickets for a specific employee.
 * REPLACE THIS WITH BACKEND API: GET /api/tickets?employeeId=XXX
 */
export async function getTicketsByEmployee(
  employeeId: string
): Promise<Ticket[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  const tickets: Ticket[] = JSON.parse(
    localStorage.getItem("tickets") || "[]"
  );
  return tickets.filter((t) => t.employeeId === employeeId);
}

/**
 * Assign a ticket to an IT person.
 * REPLACE THIS WITH BACKEND API: PATCH /api/tickets/:id/assign
 */
export async function assignTicket(
  ticketId: string,
  itPersonName: string
): Promise<Ticket> {
  await new Promise((resolve) => setTimeout(resolve, 200));

  const tickets: Ticket[] = JSON.parse(
    localStorage.getItem("tickets") || "[]"
  );
  const index = tickets.findIndex((t) => t.id === ticketId);

  if (index === -1) throw new Error("Ticket not found");

  tickets[index].assignedTo = itPersonName;
  tickets[index].status = "In Progress";
  localStorage.setItem("tickets", JSON.stringify(tickets));

  return tickets[index];
}

/**
 * Resolve a ticket.
 * REPLACE THIS WITH BACKEND API: PATCH /api/tickets/:id/resolve
 */
export async function resolveTicket(ticketId: string): Promise<Ticket> {
  await new Promise((resolve) => setTimeout(resolve, 200));

  const tickets: Ticket[] = JSON.parse(
    localStorage.getItem("tickets") || "[]"
  );
  const index = tickets.findIndex((t) => t.id === ticketId);

  if (index === -1) throw new Error("Ticket not found");

  tickets[index].status = "Resolved";
  localStorage.setItem("tickets", JSON.stringify(tickets));

  return tickets[index];
}

// ============================================================
// USER FUNCTIONS (for Admin)
// ============================================================

/**
 * Get all users.
 * REPLACE THIS WITH BACKEND API: GET /api/users
 */
export async function getAllUsers(): Promise<User[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return JSON.parse(localStorage.getItem("users") || "[]");
}
