"use client";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

export default function MonitorPage() {
  const router = useRouter();

  const [logs, setLogs] = useState<any[]>([]);
  const [status, setStatus] = useState("Stopped");
  const [processes, setProcesses] = useState<any[]>([]);
  const [topProcess, setTopProcess] = useState<any>(null);
  const [reasons, setReasons] = useState<string[]>([]);
  const [cpuHistory, setCpuHistory] = useState<number[]>([]);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // 🔄 FETCH DATA
  const fetchData = async () => {
    try {
      const monitorRes = await fetch("http://localhost:8000/monitor");
      const systemData = await monitorRes.json();

      const res = await fetch("http://localhost:8000/malware", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(systemData),
      });

      const data = await res.json();

      setCpuHistory((prev) => [...prev.slice(-20), systemData.cpu_usage]);

      const newLog = {
        time: new Date().toLocaleTimeString(),
        cpu: systemData.cpu_usage,
        memory: systemData.memory_usage,
        result: data.malware,
      };

      setLogs((prev) => [newLog, ...prev.slice(0, 9)]);
      setProcesses(data.suspicious_processes || []);
      setTopProcess(data.top_process);
      setReasons(data.reasons || []);

      setStatus(data.malware ? "⚠️ Threat Detected" : "✅ System Safe");
    } catch {
      setStatus("❌ Backend Error");
    }
  };

  // ▶ START
  const start = () => {
    if (intervalRef.current) return;
    intervalRef.current = setInterval(fetchData, 3000);
    setStatus("Monitoring...");
  };

  // ⛔ STOP
  const stop = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = null;
    setStatus("Stopped");
  };

  // 🔄 REFRESH
  const refresh = async () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    setLogs([]);
    setCpuHistory([]);
    setProcesses([]);
    setTopProcess(null);
    setReasons([]);

    setStatus("Refreshing...");
    await fetchData();
    setStatus("Stopped (Refreshed)");
  };

  // 📈 LINE GRAPH
  const getPath = () => {
    if (cpuHistory.length === 0) return "";
    const width = 300;
    const height = 100;

    return cpuHistory
      .map((v, i) => {
        const x = (i / 20) * width;
        const y = height - (v / 100) * height;
        return `${i === 0 ? "M" : "L"} ${x},${y}`;
      })
      .join(" ");
  };

  return (
    <div style={bg}>
      <div style={overlay}>

        {/* 🔙 BACK BUTTON */}
        <button onClick={() => router.push("/")} style={backBtn}>
          ⬅ Back
        </button>

        <h1 style={{ textAlign: "center" }}>
          🛡️ Xbalanque Security Dashboard
        </h1>

        <h3 style={{ textAlign: "center" }}>Status: {status}</h3>

        {/* BUTTONS */}
        <div style={btnContainer}>
          <button style={btn} onClick={start}>▶ Start</button>
          <button style={btn} onClick={refresh}>🔄 Refresh</button>
          <button style={btn} onClick={stop}>⛔ Stop</button>
        </div>

        {/* GRID */}
        <div style={grid}>

          {/* CPU */}
          <div style={card}>
            <h3>📈 CPU Activity</h3>
            <svg width="100%" height="120">
              <path d={getPath()} stroke="lime" fill="none" strokeWidth="2" />
            </svg>
          </div>

          {/* TOP PROCESS */}
          <div style={cardDanger}>
            <h3>🔥 Top Threat Process</h3>
            {topProcess ? (
              <p>
                {topProcess.name} (PID {topProcess.pid})<br />
                CPU: {topProcess.cpu}% | MEM: {topProcess.memory}%
              </p>
            ) : <p>No threat detected</p>}
          </div>

          {/* REASONS */}
          <div style={card}>
            <h3>🧠 Detection Reasons</h3>
            <ul>
              {reasons.map((r, i) => <li key={i}>{r}</li>)}
            </ul>
          </div>

        </div>

        {/* LOGS */}
        <div style={card}>
          <h3>📊 Activity Logs</h3>
          <table style={table}>
            <thead>
              <tr>
                <th>Time</th>
                <th>CPU</th>
                <th>Memory</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((l, i) => (
                <tr key={i} style={{ background: l.result ? "#440000" : "#003300" }}>
                  <td>{l.time}</td>
                  <td>{l.cpu}%</td>
                  <td>{l.memory}%</td>
                  <td>{l.result ? "⚠️ Malware" : "Safe"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PROCESSES */}
        <div style={cardDanger}>
          <h3>⚠️ Suspicious Processes</h3>
          <table style={table}>
            <thead>
              <tr>
                <th>PID</th>
                <th>Name</th>
                <th>CPU</th>
                <th>Memory</th>
              </tr>
            </thead>
            <tbody>
              {processes.length === 0 && (
                <tr><td colSpan={4}>No suspicious processes</td></tr>
              )}
              {processes.map((p, i) => (
                <tr key={i}>
                  <td>{p.pid}</td>
                  <td>{p.name}</td>
                  <td>{p.cpu}%</td>
                  <td>{p.memory}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

/* 🎨 STYLES */

const bg = {
  minHeight: "100vh",
  backgroundImage: "url('/images/pngtree-virus-malware-cyber-attack-and-internet-cyber-security-concept-image_15868707.jpg')",
  backgroundSize: "cover"
};

const overlay = {
  minHeight: "100vh",
  background: "rgba(0,0,0,0.9)",
  color: "white",
  padding: "20px",
  position: "relative" as const
};

const backBtn = {
  position: "absolute" as const,
  top: "20px",
  left: "20px",
  padding: "8px 14px",
  background: "#111",
  border: "1px solid #0ff",
  color: "#0ff",
  cursor: "pointer",
  borderRadius: "6px"
};

const btnContainer = {
  display: "flex",
  justifyContent: "center",
  gap: "20px",
  margin: "20px"
};

const btn = {
  padding: "10px 20px",
  background: "#111",
  border: "1px solid #0ff",
  color: "#0ff",
  cursor: "pointer"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr 1fr",
  gap: "20px",
  marginTop: "20px"
};

const card = {
  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(10px)",
  padding: "15px",
  borderRadius: "10px",
  border: "1px solid #0ff"
};

const cardDanger = {
  background: "rgba(255,0,0,0.1)",
  backdropFilter: "blur(10px)",
  padding: "15px",
  borderRadius: "10px",
  border: "1px solid red"
};

const table = {
  width: "100%",
  borderCollapse: "collapse" as const
};