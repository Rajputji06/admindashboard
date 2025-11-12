import React from "react";
import API from "../api/api";

export default function CredentialRow({ item, selected, onToggle, onChange }) {
  const toggleResolve = async () => {
    try {
      await API.put(`/credentials/${item._id}`, { status: item.status === "Resolved" ? "Unresolved" : "Resolved" });
      onChange?.();
    } catch (e) { console.error(e); }
  };

  const remove = async () => {
    if (!confirm("Delete this credential?")) return;
    try {
      await API.delete(`/credentials/${item._id}`);
      onChange?.();
    } catch (e) { console.error(e); }
  };

  return (
    <tr className="border-t">
      <td className="p-3"><input type="checkbox" checked={selected} onChange={onToggle} /></td>
      <td className="p-3">{item.email}</td>
      <td className="p-3 text-sm text-gray-500">{item.url || "—"}</td>
      <td className="p-3 text-sm">{item.type}</td>
      <td className="p-3 text-sm">{item.source || "—"}</td>
      <td className="p-3">
        <span className={`px-2 py-1 rounded-full text-xs ${item.status === "Resolved" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>
          {item.status}
        </span>
      </td>
      <td className="p-3 text-sm">{item.severity}</td>
      <td className="p-3 text-sm">{new Date(item.date).toLocaleDateString()}</td>
      <td className="p-3 flex gap-2">
        <button onClick={toggleResolve} className="px-2 py-1 rounded bg-gray-100">Toggle</button>
        <button onClick={remove} className="px-2 py-1 rounded bg-red-100 text-red-700">Delete</button>
      </td>
    </tr>
  );
}
