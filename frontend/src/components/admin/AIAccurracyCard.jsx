function AIAccurracyCard({ accuracy = 0, totalPredictions = 0 }) {
  const percentage = Number(accuracy) <= 1 ? accuracy * 100 : accuracy;

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-semibold text-gray-800">AI Accuracy</h3>
        <span className="text-2xl font-bold text-blue-600">
          {percentage.toFixed(1)}%
        </span>
      </div>

      <div className="w-full h-3 bg-gray-200 rounded-full">
        <div
          className="h-3 bg-blue-600 rounded-full"
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>

      <p className="text-sm text-gray-500 mt-3">
        Based on {totalPredictions} reviewed predictions
      </p>
    </div>
  );
}

export default AIAccurracyCard;