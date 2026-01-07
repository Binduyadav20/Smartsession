import React, { useEffect, useState } from "react";
import io from "socket.io-client";
import StatusCard from "./StatusCard";
import TimelineChart from "./TimelineChart";


const socket = io("http://localhost:5000");

export default function TeacherDashboard() {
  const [status, setStatus] = useState("focused");
  const [timeline, setTimeline] = useState([]);

  useEffect(() => {
    socket.on("telemetry", data => {
      setStatus(data.status);

      setTimeline(prev => [
        ...prev.slice(-9),
        { time: new Date().toLocaleTimeString(), attention: data.attention }
      ]);
    });
  }, []);

  return (
    <div>
      <h1>🧑‍🏫 Teacher Dashboard</h1>
      <StatusCard status={status} />
      <TimelineChart data={timeline} />
    </div>
  );
}
