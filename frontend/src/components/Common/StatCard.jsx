function StatCard({ title, value, color = 'blue', icon }) {
  const colorStyles = {
    blue: {
      border: 'border-blue-500',
      text: 'text-blue-600',
      bar: 'bg-blue-500',
    },
    green: {
      border: 'border-green-500',
      text: 'text-green-600',
      bar: 'bg-green-500',
    },
    yellow: {
      border: 'border-yellow-500',
      text: 'text-yellow-600',
      bar: 'bg-yellow-500',
    },
    red: {
      border: 'border-red-500',
      text: 'text-red-600',
      bar: 'bg-red-500',
    },
    purple: {
      border: 'border-purple-500',
      text: 'text-purple-600',
      bar: 'bg-purple-500',
    },
  };

  const selectedColor = colorStyles[color] || colorStyles.blue;

  return (
    <div
      className={`bg-white rounded-xl shadow-md p-6 border-l-4 ${selectedColor.border}`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">
            {title}
          </p>

          <h2 className={`text-3xl font-bold mt-2 ${selectedColor.text}`}>
            {value}
          </h2>
        </div>

        {icon && (
          <div className={`text-2xl ${selectedColor.text}`}>
            {icon}
          </div>
        )}
      </div>

      <div className={`h-1 w-full rounded-full mt-5 ${selectedColor.bar}`} />
    </div>
  );
}

export default StatCard;