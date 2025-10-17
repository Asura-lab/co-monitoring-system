"use client";

import { useAuth } from "@/contexts/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Welcome, {user?.name}</h2>
        <p>
          This is your secure dashboard where you can monitor your CO sensors
          and manage your devices.
        </p>

        <div className="mt-6">
          <h3 className="text-lg font-medium mb-2">Your Devices</h3>
          {user?.devices?.length > 0 ? (
            <ul className="list-disc pl-6">
              {user.devices.map((device) => (
                <li key={device.id}>Device ID: {device.id}</li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">
              You don&apos;t have any devices connected yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
