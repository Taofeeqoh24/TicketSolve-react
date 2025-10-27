import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const schema = z
  .object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Enter a valid email address"),
    password: z.string().min(6, "Password must be at least 6 characters long"),
    confirmPassword: z
      .string()
      .min(6, "Confirm Password must be at least 6 characters long"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

function RegisterPage() {
  const navigate = useNavigate();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  // Handle form submission
  const onSubmit = (data) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const userExists = users.find((user) => user.email === data.email);

    if (userExists) {
      alert("User already registered!");
      return;
    }

    users.push({
      name: data.name,
      email: data.email,
      password: data.password,
    });
    localStorage.setItem("users", JSON.stringify(users));
    toast.success("Registration successful!");

    setTimeout(() => navigate("/login"), 2000);
  };

  return (
    <>
      <div className="flex items-center justify-center h-screen">
        <Toaster />
        <div className="mx-auto p-10 bg-white rounded-lg shadow-lg">
          <h1 className="text-2xl font-bold mb-6 text-center">Signup</h1>
          <form
            className=" flex flex-col gap-2 w-72 lg:w-96 justify-center align-center mx-auto"
            onSubmit={handleSubmit(onSubmit)}
          >
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              {...register("name")}
              placeholder="Username"
              className="p-2 border border-gray-300 rounded "
            />
            {errors.name && (
              <span className="text-red-500 text-sm">
                {errors.name.message}
              </span>
            )}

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

            <label htmlFor="name">Confirm Password:</label>
            <input
              {...register("confirmPassword")}
              type="password"
              className="p-2 border border-gray-300 rounded"
            />
            {errors.confirmPassword && (
              <span className="text-red-500 text-sm">
                {errors.confirmPassword.message}
              </span>
            )}

            <button
              type="submit"
              className="p-2 bg-purple-500 rounded text-white font-bold"
            >
              Submit
            </button>

            <div className="text-center">
              <p className="text-xs font-semibold">
                Already have an account?{" "}
                <span
                  className="text-primary text-purple-800 font-bold hover:underline cursor-pointer"
                  onClick={() => navigate("/login")}
                >
                  Sign In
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

export default RegisterPage;
