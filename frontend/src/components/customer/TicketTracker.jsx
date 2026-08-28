const steps = ['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'];

function TicketTracker({ status = 'OPEN' }) {
  const currentIndex = steps.indexOf(status);

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h3 className="font-semibold mb-6">Ticket Progress</h3>

      <div className="flex items-center">
        {steps.map((step, index) => {
          const completed = index <= currentIndex;

          return (
            <div key={step} className="flex-1 flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-sm text-white ${
                    completed ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  {index + 1}
                </div>
                <span className="mt-2 text-xs text-gray-600">{step}</span>
              </div>

              {index < steps.length - 1 && (
                <div
                  className={`h-1 flex-1 mx-2 ${
                    index < currentIndex ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TicketTracker;