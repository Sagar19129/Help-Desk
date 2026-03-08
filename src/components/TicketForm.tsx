/**
 * TicketForm - A form for employees to raise a new IT support ticket.
 * Collects: title, description, asset type, and priority.
 */

import { useState } from "react";
import { Priority } from "@/types/types";

interface TicketFormProps {
  onSubmit: (data: {
    title: string;
    description: string;
    assetType: string;
    priority: Priority;
  }) => void;
  isSubmitting: boolean;
}

const TicketForm = ({ onSubmit, isSubmitting }: TicketFormProps) => {
  // Form state - each field gets its own useState
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assetType, setAssetType] = useState("");
  const [priority, setPriority] = useState<Priority>("Medium");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ title, description, assetType, priority });
    // Reset form after submission
    setTitle("");
    setDescription("");
    setAssetType("");
    setPriority("Medium");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-card text-card-foreground rounded-lg border p-6 shadow-sm space-y-4">
      <h2 className="text-lg font-semibold">Raise a New Ticket</h2>

      {/* Issue Title */}
      <div>
        <label className="block text-sm font-medium mb-1">Issue Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder="e.g. Laptop not turning on"
          className="w-full px-3 py-2 border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {/* Issue Description */}
      <div>
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          rows={3}
          placeholder="Describe your issue in detail..."
          className="w-full px-3 py-2 border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
        />
      </div>

      {/* Asset Type */}
      <div>
        <label className="block text-sm font-medium mb-1">Asset Type</label>
        <select
          value={assetType}
          onChange={(e) => setAssetType(e.target.value)}
          required
          className="w-full px-3 py-2 border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="">Select asset type...</option>
          <option value="Laptop">Laptop</option>
          <option value="Desktop">Desktop</option>
          <option value="Printer">Printer</option>
          <option value="Network">Network</option>
          <option value="Software">Software</option>
          <option value="Email">Email</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {/* Priority */}
      <div>
        <label className="block text-sm font-medium mb-1">Priority</label>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          className="w-full px-3 py-2 border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-md font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {isSubmitting ? "Submitting..." : "Submit Ticket"}
      </button>
    </form>
  );
};

export default TicketForm;
