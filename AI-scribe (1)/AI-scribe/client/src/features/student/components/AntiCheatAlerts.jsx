// src/features/student/components/AntiCheatAlerts.jsx
import React from "react";

const AntiCheatAlerts = ({ alerts = [] }) => {
  if (alerts.length === 0) {
    return <p className="text-sm text-gray-500">No alerts</p>;
  }

  return (
    <div className="space-y-2">
      {alerts.slice(0, 5).map((alert, i) => (
        <div key={i} className="bg-red-100 border-l-4 border-red-500 p-2 text-sm text-red-700">
          ⚠️ {alert.message || alert.type}
        </div>
      ))}
    </div>
  );
};

export default AntiCheatAlerts; // 👈 THIS IS REQUIRED