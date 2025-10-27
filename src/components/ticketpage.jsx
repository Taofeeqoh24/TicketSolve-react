import React from 'react'
import {Toaster} from 'react-hot-toast';
import TicketForm from './ticketform.jsx';

function TicketPage({ setActiveTab }) {
  
  return (
    <>
      <div className="min-h-screen bg-gray-50 p-6">
      <Toaster position="bottom-right" />
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="lg:text-3xl text-sm  font-bold text-purple-800">Ticket Management Screen</h1>
        </div>

        {/* Ticket Form */}
        <TicketForm setActiveTab={setActiveTab}  />

      </div>
    </div>
    </>
  )
}

export default TicketPage;