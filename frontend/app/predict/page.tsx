"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Predict() {
  const router = useRouter();

  const [form, setForm] = useState({
    skills_count: "",
    projects: "",
    coding_hours: "",
    learning_hours: "",
    certificates: "",
    github_commits: "",
    login_frequency: "",
  });

  const [result, setResult] = useState<string | null>(null);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendData = async () => {
    const res = await fetch("http://localhost:8000/predict", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        skills_count: Number(form.skills_count),
        projects: Number(form.projects),
        coding_hours: Number(form.coding_hours),
        learning_hours: Number(form.learning_hours),
        certificates: Number(form.certificates),
        github_commits: Number(form.github_commits),
        login_frequency: Number(form.login_frequency),
      }),
    });

    const data = await res.json();

    const labels: any = {
      0: "Beginner 🟢",
      1: "Intermediate 🟡",
      2: "Advanced 🔴",
    };

    setResult(labels[data.cluster]);
  };

  return (
    <div style={{ padding: "20px", background: "#0a0a0a", color: "white", minHeight: "100vh" }}>
      
      <button onClick={() => router.push("/")}>⬅ Back</button>

      <h1>User Intelligence</h1>

      {Object.keys(form).map((key) => (
        <input
          key={key}
          name={key}
          placeholder={key}
          value={(form as any)[key]}
          onChange={handleChange}
          style={{ display: "block", margin: "5px", padding: "8px" }}
        />
      ))}

      <button onClick={sendData}>Predict</button>

      {result && <h2>Result: {result}</h2>}
    </div>
  );
}