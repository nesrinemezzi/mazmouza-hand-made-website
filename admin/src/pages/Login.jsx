import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";

import backendUrl from "../config/api";

function Login() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("adminToken");

    if (token) {
      window.location.href = "/";
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setErrorMessage("");

      const response = await axios.post(`${backendUrl}/api/admin/login`, {
        userName,
        password,
      });

      if (response.data.success) {
        localStorage.setItem("adminToken", response.data.token);

        localStorage.setItem("adminUserName", userName);

        window.location.href = "/";
      } else {
        setErrorMessage(response.data.message);
      }
    } catch (error) {
      console.log(error);

      setErrorMessage(error.response?.data?.message || "Login failed");
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="card w-full max-w-md bg-base-100 shadow-xl">
        <div className="card-body">
          <h1 className="text-3xl font-bold text-center">Admin Login</h1>

          <form className="space-y-4 mt-6" onSubmit={handleLogin}>
            <div>
              <label className="label">Username</label>

              <input
                type="text"
                className="input input-bordered w-full"
                placeholder="Enter username"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
              />
            </div>

            <div>
              <label className="label">Password</label>

              <input
                type="password"
                className="input input-bordered w-full"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {errorMessage && (
              <div className="alert alert-error">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 shrink-0 stroke-current"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>

                <span>{errorMessage}</span>
              </div>
            )}

            <button type="submit" className="btn btn-info w-full">
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
