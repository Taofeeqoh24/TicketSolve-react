import React from 'react'
import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();
  return (
    <>
      <div className="landing">
        <header className="flex items-center justify-around p-5 shadow-md mx-auto bg-[#f6fafd]">
          <h1 className='text-xl'>Ticket<span className='font-bold text-purple-800'>Solve</span></h1>
          <nav className='hidden md:block lg:block'>
            <ul className="flex gap-4">
              <li>Product</li>
              <li>Features</li>
              <li>Pricing</li>
              <li>Company</li>
            </ul>
          </nav>
          <div className="gap-2 flex">
            <button 
              className="px-6 py-2 bg-purple-500 text-white rounded-3xl text-sm font-bold"
              onClick={() => navigate("/login")}
              >
              Login
            </button>
            <button 
              className="px-4 py-2 text-purple-500 rounded-3xl text-sm font-bold border"
              onClick={() => navigate("/register")}
              >
              Get Started
            </button>
          </div>
        </header>

        <main className="main h-96 font-bold flex flex-col items-center justify-center text-center">
          <svg
            className="decorative-svg"
            width="200"
            height="200"
            viewBox="0 0 400 400"
          >
            <circle cx="200" cy="200" r="150" fill="url(#grad)" opacity="0.4" />
            <defs>
              <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="50%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
          </svg>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
            Simplify Your Workflow with Ticket<span className='font-bold text-purple-800'>Solve</span>
          </h2>
          <p className="text-sm md:text-lg lg:text-lg mb-6 text-wrap px-4 max-w-xl">
            Keep your team in sync. Prioritize, assign, and close tickets
            without the stress. handle every ticket like a pro. Fast,
            transparent, and built for growing teams
          </p>
          <button 
            className="bg-purple-500 hover:animate-bounce font-semibold text-white px-6 py-3 rounded-md"
            onClick={() => navigate("/register")}
            >
            Get Started for Free
          </button>
        </main>
      </div>

      <section className="flex flex-col items-center justify-center p-10 bg-[#f6fafd] gap-10 ">
        <span className="mt-4">
          <h1 className="font-bold text-3xl">
            Built for Speed and Simplicity.
          </h1>
          <p className="mt-2 text-center">
            From open to resolved — everything just flows.
          </p>
        </span>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          <div className="features-box">
            <h2 className="features-header">SMART</h2>
            <p>
              Monitor every issue from start to finish with real-time updates
              and intuitive dashboards.
            </p>
          </div>

          <div className="features-box">
            <h2 className="features-header">
              Analytics
            </h2>
            <p>
              Turn your data into decisions with visual reports that track
              performance, response time, and resolution rates
            </p>
          </div>

          <div className="features-box">
            <h2 className="features-header">
              Collaboration
            </h2>
            <p>
              Assign, comment, and resolve tickets effortlessly as a team — no
              message lost, no task forgotten.
            </p>
          </div>

          <div className="features-box">
            <h2 className="features-header">
              Automation
            </h2>
            <p>
              Assign, comment, and resolve tickets effortlessly as a team — no
              message lost, no task forgotten.
            </p>
          </div>

          <div className="features-box">
            <h2 className="features-header">
              Collaboration
            </h2>
            <p>
              Assign, comment, and resolve tickets effortlessly as a team — no
              message lost, no task forgotten.
            </p>
          </div>

          <div className="features-box">
            <h2 className="features-header">
              Collaboration
            </h2>
            <p>
              Assign, comment, and resolve tickets effortlessly as a team — no
              message lost, no task forgotten.
            </p>
          </div>
        </div>
      </section>

      <footer className="flex items-center justify-center p-4 rounded-md shadow-md mx-auto text-white bg-gray-700 font-bold">
        <aside className="text-center text-sm">
          <p>Copyright &copy; Taofeeqoh 2025 - All Right Reserved</p>
          <p>Designed for HNG 13 - Stage 2 Task</p>
        </aside>
      </footer>
    </>
  );
}

export default Landing;

