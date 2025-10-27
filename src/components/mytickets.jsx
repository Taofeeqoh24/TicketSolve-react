import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

function MyTickets() {
  const [tickets, setTickets] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "open",
  });

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("tickets")) || [];
    setTickets(stored);
  }, []);

  //delete ticket
  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this ticket?")) {
      const updated = tickets.filter((ticket) => ticket.id !== id);
      setTickets(updated);
      localStorage.setItem("tickets", JSON.stringify(updated));
      toast.success("Ticket deleted successfully!");
    }
  };

  //load ticket data into form for editing
  const handleEdit = (ticket) => {
    setSelectedTicket(ticket);
    setFormData({
      title: ticket.title,
      description: ticket.description,
      status: ticket.status,
    });
    setShowModal(true);
  };

  //handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  //save edited ticket
  const handleUpdate = (e) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.description.trim()) {
      toast.error("Title and Description cannot be empty.");
      return;
    }

    const updatedTickets = tickets.map((ticket) =>
      ticket.id === selectedTicket.id ? { ...ticket, ...formData } : ticket
    );
    setTickets(updatedTickets);
    localStorage.setItem("tickets", JSON.stringify(updatedTickets));

    toast.success("Ticket updated successfully!");
    setShowModal(false);
    setSelectedTicket(null);
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Toaster position="bottom-right" />
      <h1 
        className="text-3xl font-bold mb-6"
      >
        My Tickets</h1>

      {tickets.length === 0 ? (
        <p className="text-gray-600">No tickets yet.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tickets.map((ticket) => (
            <div
              key={ticket.id}
              className="bg-white p-4 rounded-lg shadow-md border border-gray-200"
            >
              <h2 className="text-lg font-semibold">{ticket.title}</h2>
              <p className="text-sm text-gray-600 mb-2">{ticket.description}</p>
              <span
                className={`inline-block text-xs font-semibold px-2 py-1 rounded ${
                  ticket.status === "open"
                    ? "bg-green-100 text-green-700"
                    : ticket.status === "in_progress"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {ticket.status.replace("_", " ")}
              </span>

              <div className="flex justify-end gap-2 mt-4">
                <button 
                  className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
                  aria-label="Edit button"
                  onClick={() => handleEdit(ticket)}  
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(ticket.id)}
                  aria-label="delete button"
                  className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-purple-300/50 bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Edit Ticket</h2> 

            <form onSubmit={handleUpdate} className="flex flex-col gap-4">
              <div>
                <label className="block font-semibold mb-1">Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded"
                  placeholder="Enter ticket title"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded"
                  placeholder="Enter ticket description"
                  required
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded"
                >
                  <option value="open">Open</option>
                  <option value="in_progress">In Progress</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}  
    </div>
  );
}


export default MyTickets;
