function StatCard({ title, value, color = 'blue' }) {
  const colorMap = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    yellow: 'bg-yellow-500',
  }
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="text-gray-500 text-sm">{title}</div>
      <div className="text-3xl font-bold mt-2">{value}</div>
      <div className={`h-2 ${colorMap[color]} mt-4 rounded`}></div>
    </div>
  )
}

export default StatCard