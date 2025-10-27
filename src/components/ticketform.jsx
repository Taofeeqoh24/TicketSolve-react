import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Zod validation schema
const schema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  status: z.enum(["open", "in_progress", "closed"], {
    errorMap: () => ({ message: "Status must be Open, In Progress, or Closed" }),
  }),
});

function TicketForm({ setActiveTab }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data) => {
    const existingTickets = JSON.parse(localStorage.getItem("tickets")) || [];

    const newTicket = {
      id: Date.now(),
      ...data,
    };

    localStorage.setItem("tickets", JSON.stringify([...existingTickets, newTicket]));
    toast.success("Ticket created successfully!");

    reset();
    setTimeout(() => setActiveTab("my-tickets"), 1500);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 bg-white lg:p-6 p-1 rounded-lg shadow-md"
    >
      {/* Title */}
      <div>
        <label className="block font-semibold mb-1">Title</label>
        <input
          {...register("title")}
          placeholder="Enter ticket title"
          aria-label="Title"
          className="border border-gray-300 rounded p-2 w-full"
        />
        {errors.title && (
          <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
        )}
      </div>

      {/* Description */}
      <div>
        <label className="block font-semibold mb-1">Description</label>
        <textarea
          {...register("description")}
          placeholder="Describe the issue"
          aria-label="description"
          className="border border-gray-300 rounded p-2 w-full"
        ></textarea>
      </div>

      {/* Status */}
      <div>
        <label className="block font-semibold mb-1">Status</label>
        <select
          {...register("status")}
          className="border border-gray-300 rounded p-2 w-full"
          aria-label="status"
        >
          <option value="" disabled>Select status</option>
          <option value="open">Open</option>
          <option value="in_progress">In Progress</option>
          <option value="closed">Closed</option>
        </select>
        {errors.status && (
          <p className="text-red-500 text-sm mt-1">{errors.status.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-md"
      >
        Save Ticket
      </button>
    </form>
  );
}

export default TicketForm;
