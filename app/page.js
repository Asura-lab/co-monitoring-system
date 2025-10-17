"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { useEffect, useState } from "react";
import mqtt from "mqtt";

export default function Home() {
  const [sensorData, setSensorData] = useState({
    co_ppm: 0,
    temperature: 0,
    humidity: 0,
  });

  const [coHistory, setCoHistory] = useState([]);

  // Function to format time for display
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  useEffect(() => {
    const client = mqtt.connect(
      "wss://e79304a575334454a6e9ec4b702397fd.s1.eu.hivemq.cloud:8884/mqtt",
      {
        username: "asura",
        password: "ESP32project",
        clientId: "NextJs_Client_" + Math.random().toString(16).substr(2, 8),
        protocol: "wss",
      }
    );

    client.on("connect", () => {
      console.log("Connected to MQTT");
      client.subscribe("MCO001/co");
      client.subscribe("MCO001/temperature");
      client.subscribe("MCO001/humidity");
    });

    client.on("message", (topic, message) => {
      const msg = parseFloat(message.toString());
      if (topic === "MCO001/co") {
        setSensorData((prev) => ({ ...prev, co_ppm: msg }));

        // Add new data point with timestamp
        const now = Date.now();
        setCoHistory((prev) => {
          // Keep only data from the last hour
          const oneHourAgo = now - 60 * 60 * 1000;
          const filteredHistory = prev.filter(
            (item) => item.timestamp > oneHourAgo
          );

          // Add new data point
          return [
            ...filteredHistory,
            {
              timestamp: now,
              time: formatTime(now),
              value: msg,
            },
          ];
        });
      } else if (topic === "MCO001/temperature") {
        setSensorData((prev) => ({ ...prev, temperature: msg }));
      } else if (topic === "MCO001/humidity") {
        setSensorData((prev) => ({ ...prev, humidity: msg }));
      }
    });

    // Set up automatic update of timestamps every minute to refresh relative times
    const intervalId = setInterval(() => {
      setCoHistory((prev) => {
        // Only update if we have data
        if (prev.length === 0) return prev;

        // Remove data older than 1 hour
        const oneHourAgo = Date.now() - 60 * 60 * 1000;
        return prev
          .filter((item) => item.timestamp > oneHourAgo)
          .map((item) => ({
            ...item,
            time: formatTime(item.timestamp),
          }));
      });
    }, 60000); // Update every minute

    return () => {
      clearInterval(intervalId);
      client.end();
    };
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold text-center mb-6">
        CO Monitoring System
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold">CO Level</h2>
          <p className="text-xl">{sensorData.co_ppm} ppm</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold">Temperature</h2>
          <p className="text-xl">{sensorData.temperature} °C</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold">Humidity</h2>
          <p className="text-xl">{sensorData.humidity} %</p>
        </div>
      </div>

      {/* CO Graph */}
      <div className="bg-white p-6 rounded-lg shadow-lg min-h-[600px]">
        <h2 className="text-2xl font-semibold mb-4">
          CO Level History (Last Hour)
        </h2>
        <div style={{ width: "100%", height: 540 }}>
          <ResponsiveContainer>
            <LineChart data={coHistory}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="time"
                tick={{ fontSize: 12 }}
                interval="preserveStartEnd"
              />
              <YAxis domain={["auto", "auto"]} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#8884d8"
                strokeWidth={2}
                dot={{ r: 1 }}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
