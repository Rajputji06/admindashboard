import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ClientsPanel({ clients = [], selectedClient }) {
  return (
    <div className="space-y-4 p-4 bg-gray-100 rounded-2xl shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">Client Profile</h2>
        <Button
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm"
          onClick={() => alert("Add client modal coming soon!")}
        >
          + Add Client
        </Button>
      </div>

      {selectedClient ? (
        <Card className="bg-white shadow-md rounded-xl">
          <CardContent className="p-4 space-y-2">
            <div>
              <p className="text-gray-600 text-sm">Client Name</p>
              <h3 className="text-lg font-medium text-gray-900">{selectedClient.name}</h3>
            </div>

            <div>
              <p className="text-gray-600 text-sm">Client ID</p>
              <p className="text-gray-800 font-medium">{selectedClient.id}</p>
            </div>

            <div>
              <p className="text-gray-600 text-sm">Status</p>
              <span
                className={`px-2 py-1 text-xs rounded-full ${
                  selectedClient.status === "Active"
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-200 text-gray-600"
                }`}
              >
                {selectedClient.status}
              </span>
            </div>

            <div>
              <p className="text-gray-600 text-sm">Email</p>
              <p className="text-gray-800">{selectedClient.email || "N/A"}</p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="text-gray-500 text-sm italic">
          No client selected. Please select a client to view details.
        </div>
      )}

      {/* Optional client list below */}
      <div className="mt-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-2">All Clients</h3>
        <div className="space-y-2">
          {clients.map((client) => (
            <div
              key={client.id}
              className={`cursor-pointer p-3 rounded-lg border text-sm ${
                selectedClient && selectedClient.id === client.id
                  ? "bg-gray-200 border-gray-400"
                  : "bg-white hover:bg-gray-50 border-gray-200"
              }`}
            >
              {client.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
