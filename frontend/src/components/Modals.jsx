import React, { useState } from "react";
import API from "../api/api";

export default function Modals({ visible, onClose, clientId, onUploaded }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!visible) return null;

  const upload = async () => {
    if (!file) return alert("Choose CSV file");
    const fd = new FormData();
    fd.append("file", file);
    if (clientId) fd.append("client", clientId);
    setLoading(true);
    try {
      await API.post("/credentials/bulk-upload", fd, { headers: { "Content-Type": "multipart/form-data" } });
      onUploaded?.();
      onClose();
    } catch (err) {
      alert(err.response?.data?.message || "Upload failed");
    } finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose}></div>
      <div className="relative bg-white p-6 rounded shadow max-w-lg w-full">
        <h3 className="font-semibold mb-2">Bulk upload CSV</h3>
        <p className="text-sm text-gray-500 mb-4">CSV rows: email,url,type,source,severity (no header)</p>
        <input type="file" accept=".csv" onChange={e=>setFile(e.target.files?.[0])} />
        <div className="mt-4 flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 border rounded">Cancel</button>
          <button onClick={upload} disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded">{loading ? "Uploading..." : "Upload"}</button>
        </div>
      </div>
    </div>
  );
}
