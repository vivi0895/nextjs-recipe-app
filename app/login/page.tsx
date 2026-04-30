"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
const router = useRouter();
  const handleLogin = (e: any) => {
    e.preventDefault();

    if (email === "test@test.com" && password === "1234") {
      setMessage("Login successful");
       setTimeout(() => {
  router.push("/");
}, 1000);
    } else {
      setMessage("Invalid credentials");
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button type="submit">Login</button>

      {message && <p>{message}</p>}
    </form>
  );
}