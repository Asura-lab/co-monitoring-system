"use client";
import { useState } from "react";

export default function DevicePage() {
  const [devices, setDevices] = useState(initialDevices);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    deviceId: "",
    name: "",
    location: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddDevice = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/devices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const newDevice = await res.json();
    setDevices([...devices, newDevice]);
    setForm({ deviceId: "", name: "", location: "" });
    setShowModal(false);
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Devices</h1>
      <button
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded"
        onClick={() => setShowModal(true)}
      >
        Add Device
      </button>
      <ul className="space-y-2">
        {devices.map((device) => (
          <li
            key={device.id || device.deviceId}
            className="border p-4 rounded-md"
          >
            <h2 className="text-xl">{device.name}</h2>
            <p>Device ID: {device.deviceId}</p>
            <p>Location: {device.location}</p>
            <p>Status: {device.status}</p>
          </li>
        ))}
      </ul>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
            <h2 className="text-lg font-bold mb-4">Add Device</h2>
            <form onSubmit={handleAddDevice} className="space-y-4">
              <div>
                <label className="block mb-1 font-medium">Device ID</label>
                <input
                  type="text"
                  name="deviceId"
                  value={form.deviceId}
                  onChange={handleChange}
                  required
                  className="w-full border px-2 py-1 rounded"
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">Device Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full border px-2 py-1 rounded"
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">
                  Device Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  required
                  className="w-full border px-2 py-1 rounded"
                />
              </div>
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  className="px-4 py-2 bg-gray-300 rounded"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded"
                >
                  Add
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
