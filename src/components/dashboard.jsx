import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import TicketPage from "./ticketpage";
import MyTickets from "./mytickets";

function DashboardPage() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const tickets = JSON.parse(localStorage.getItem("tickets")) || [];

  const openCount = tickets.filter(t => t.status === "open").length;
  const closedCount = tickets.filter(t => t.status === "closed").length;
  
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("user");
      navigate("/");
    }
  }
  return (
    <>
      <section className="max-w-[1440px]">
        <header className="flex justify-around items-center p-2 mt-3 rounded-3xl shadow-md mx-auto bg-[#f6fafd]">
          <h2>Ticket<span className='font-bold text-purple-800'>Solve</span></h2>
          <div className="flex">
            <button 
              className="px-6 py-2 bg-purple-500 text-white rounded-3xl text-sm font-bold"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </header>

        <div className="flex m-2">
          <aside className="rounded-sm p-2 w-2/5 md:w-1/5 lg:w-1/5 bg-purple-800 h-screen">
            <h2 className="p-4 font-bold text-2xl text-white">Ticket</h2>

            <nav>
              <ul className="flex flex-col p-4 gap-4 text-white font-bold">
                <li
                  onClick={() => setActiveTab("dashboard")}
                  className="hover:bg-purple-500 hover:p-2 cursor-pointer"
                >
                  Dashboard
                </li>
                <li 
                  className="hover:bg-purple-500 hover:p-2"
                  onClick={() => setActiveTab("tickets")}
                >
                    Create Ticket
                </li>
                <li 
                  className="hover:bg-purple-500 hover:p-2"
                  onClick={() => setActiveTab("my-tickets")}
                >
                  My Tickets
                </li>
                <li className="hover:bg-purple-500 hover:p-2">Profile</li>
              </ul>
            </nav>
          </aside>

          <main className="lg:p-4 lg:w-4/5 w-3/5 text-purple-500 font-bold shadow-md rounded-sm bg-white">
            {activeTab === "dashboard" && (
              <>
                <h5 className="text-center mt-2">Dashboard</h5>
                <h4 className="text-sm mt-4 p-6">Ticket Summary</h4>
                
                <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-3 p-6">
                  <div className="summary-box bg-[#16A34A]">
                    <h2 className="summary-header">TOTAL TICKETS</h2>
                    <p className="text-4xl">
                      {tickets.length}
                    </p>
                  </div>
                  <div className="summary-box bg-[#F59E0B]">
                    <h2 className="summary-header">OPEN TICKETS</h2>
                    <p className="text-4xl">
                      {openCount}
                    </p>
                  </div>
                  <div className="summary-box bg-[#6B7280]">
                    <h2 className="summary-header">RESOLVED TICKETS</h2>
                    <p className="text-4xl">
                      {closedCount}
                    </p>
                  </div>
                </div>
              </>
            )}
            {activeTab === "tickets" && <TicketPage setActiveTab={setActiveTab} />}
            {activeTab === "my-tickets" && <MyTickets />}
          </main>
        </div>
      </section>
    </>
  );
}

export default DashboardPage;
