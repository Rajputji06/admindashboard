export default function StatsCards() {
  const stats = [
    { title: "Total Clients", value: "124" },
    { title: "Active Projects", value: "36" },
    { title: "Pending Tasks", value: "12" },
    { title: "Revenue", value: "$23,400" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {stats.map((s, i) => (
        <div
          key={i}
          className="bg-white p-6 rounded-xl shadow hover:shadow-md transition"
        >
          <h3 className="text-gray-500 text-sm">{s.title}</h3>
          <p className="text-2xl font-semibold text-gray-800 mt-2">{s.value}</p>
        </div>
      ))}
    </div>
  );
}
