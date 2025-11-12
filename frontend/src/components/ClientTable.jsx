import { useState } from "react";

export default function ClientsPanel() {
  const [showModal, setShowModal] = useState(false);
  const [clientName, setClientName] = useState("");
  const [clientCode, setClientCode] = useState("");

  const handleAddClient = (e) => {
    e.preventDefault();
    console.log("New client:", { clientName, clientCode });
    setShowModal(false);
    setClientName("");
    setClientCode("");
  };

  return (
    <div className="bg-white rounded-2xl shadow p-4 relative">
      <div className="flex justify-between items-center mb-3">
        <h2 className="font-semibold text-gray-700">Clients</h2>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1 rounded"
        >
          + Add
        </button>
      </div>

      <div className="border-t pt-3 text-gray-600 text-sm">
        <p className="font-medium">Acme Corp</p>
        <p className="text-gray-400 text-xs">client1</p>
      </div>

      {/* Add Client Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-96 animate-fadeIn">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              Add New Client
            </h3>
            <form onSubmit={handleAddClient} className="space-y-4">
              <div>
                <label className="text-sm text-gray-600">Client Name</label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  required
                  className="w-full border rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600">Client Code</label>
                <input
                  type="text"
                  value={clientCode}
                  onChange={(e) => setClientCode(e.target.value)}
                  required
                  className="w-full border rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 text-gray-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
