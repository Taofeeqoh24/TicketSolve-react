import React from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast, { Toaster } from "react-hot-toast";

const schema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

function LoginPage() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  // Handle form submission
  const handleLogin = (data) => {
    const { email, password } = data;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );


    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
      toast.success("Login successful!");

      setTimeout(() => navigate("/dashboard"), 2000);
    } else {
      toast.error("Invalid email or password!");
    }

    if (!user) {
      setTimeout(() => navigate("/register"), 1000);
    }
  };
  return (
    <>
      <div className="flex items-center justify-center h-screen">
        <Toaster />
        <div className="mx-auto p-10 bg-white rounded-lg shadow-lg">
          <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>
          <form
            className="flex w-72 lg:w-96 flex-col gap-2 justify-center align-center mx-auto"
            onSubmit={handleSubmit(handleLogin)}
          >
            <label htmlFor="name">Email:</label>
            <input
              {...register("email")}
              type="email"
              placeholder="Enter a valid email address"
              className="p-2 border border-gray-300 rounded"
            />
            {errors.email && (
              <span className="text-red-500 text-sm">
                {errors.email.message}
              </span>
            )}

            <label htmlFor="name">Password:</label>
            <input
              {...register("password")}
              type="password"
              className="p-2 border border-gray-300 rounded"
            />
            {errors.password && (
              <span className="text-red-500 text-sm">
                {errors.password.message}
              </span>
            )}

            <span className="mt-2 text-xs text-gray-500"></span>
            <button
              type="submit"
              className="p-2 bg-purple-500 rounded text-white font-bold"
            >
              Submit
            </button>

            <div className="text-center">
              <p className="text-xs font-semibold">
                Don't have an account?{" "}
                <span
                  className="text-primary text-purple-800 font-bold hover:underline cursor-pointer"
                  onClick={() => navigate("/register")}
                >
                  Signup
                </span>
              </p>
            </div>
          </form>
        </div>
      </div>
      <footer className="flex items-center justify-center p-4 rounded-md shadow-md mx-auto text-white bg-gray-700 font-bold">
        <aside className="text-center text-sm">
          <p>Copyright &copy; Taofeeqoh 2025 - All Right Reserved</p>
          <p>Designed for HNG 13 - Stage 2 Task</p>
        </aside>
      </footer>
    </>
  );
}

export default LoginPage;
