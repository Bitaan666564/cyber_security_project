"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const router = useRouter();
  const [active, setActive] = useState<string | null>(null);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('/images/pngtree-virus-malware-cyber-attack-and-internet-cyber-security-concept-image_15868707.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <style>
        {`
        @keyframes pulse {
          0% { box-shadow: 0 0 10px rgba(30,144,255,0.4); }
          50% { box-shadow: 0 0 30px rgba(30,144,255,1); }
          100% { box-shadow: 0 0 10px rgba(30,144,255,0.4); }
        }
      `}
      </style>

      {/* OVERLAY */}
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "rgba(0,0,0,0.75)",
          padding: "40px",
          color: "white",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "42px" }}>🛡️ Xbalanque</h1>
        <p style={{ color: "#ccc" }}>
          Real-Time Malware Detection & User Protection System
        </p>

        {/* COMPONENTS */}
        <h2 style={{ marginTop: "40px" }}>🔧 System Components</h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          {[
            ["🧠 ML Detection", "AI based classification"],
            ["💻 System Monitoring", "Tracks CPU & Memory"],
            ["🌐 Network Access", "Detects abnormal behaviour"],
            ["⚠️ Threat Alerts", "Instant malware alerts"],
          ].map((item, i) => (
            <div
              key={i}
              style={cardStyle}
              onClick={() => setActive(item[0])}
              onMouseEnter={(e) =>
                (e.currentTarget.style.boxShadow =
                  "0 0 25px rgba(0,150,255,0.9)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.boxShadow =
                  "0 0 10px rgba(0,150,255,0.3)")
              }
            >
              <h3>{item[0]}</h3>
              <p>{item[1]}</p>
            </div>
          ))}
        </div>

        {/* INTERACTIVE INFO */}
        {active && (
          <div
            style={{
              marginTop: "20px",
              background: "rgba(0,0,0,0.7)",
              padding: "15px",
              borderRadius: "10px",
            }}
          >
            <h3>{active}</h3>
            <p>
              {active === "🧠 ML Detection" &&
                "Uses ML to classify system behaviour."}
              {active === "💻 System Monitoring" &&
                "Tracks real-time CPU and memory usage."}
              {active === "🌐 Network Access" &&
                "Detects abnormal traffic patterns."}
              {active === "⚠️ Threat Alerts" &&
                "Gives instant alerts for threats."}
            </p>
          </div>
        )}

        {/* BUTTON */}
        <button
          onClick={() => router.push("/monitor")}
          style={{
            marginTop: "40px",
            padding: "14px 25px",
            background: "#1e90ff",
            borderRadius: "6px",
            color: "white",
            cursor: "pointer",
            animation: "pulse 2s infinite",
          }}
        >
          🔍 Start Live Monitoring
        </button>
      </div>
    </div>
  );
}

const cardStyle = {
  background: "rgba(20,20,20,0.85)",
  padding: "20px",
  width: "220px",
  borderRadius: "12px",
  border: "1px solid #333",
  boxShadow: "0 0 10px rgba(0,150,255,0.3)",
};