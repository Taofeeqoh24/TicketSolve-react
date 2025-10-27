import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from './components/landing.jsx';
import RegisterPage from './auth/register.jsx';
import LoginPage from './auth/login.jsx';
import DashboardPage from './components/dashboard.jsx';
import TicketPage from './components/ticketpage.jsx';
import MyTickets from './components/mytickets.jsx';
import ProtectedRoute from './components/protectedRoute.jsx';

function App() {
  return (
    <>
      <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route 
          path="/dashboard" 
          element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
          } 
        />
        <Route 
          path="/ticket" 
          element={
          <ProtectedRoute>
            <TicketPage />
          </ProtectedRoute>
          } 
        />
        <Route 
          path="/my-tickets" 
          element={
          <ProtectedRoute>
            <MyTickets />
          </ProtectedRoute>
          } 
        />
      </Routes>
    </Router>
    </>
  );
}

export default App