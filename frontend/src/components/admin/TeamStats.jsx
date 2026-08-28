function TeamStats({ stats = {} }) {
  const teams = [
    {
      key: 'CALL_TEAM',
      label: 'Call Centre Team',
      color: 'text-red-600',
    },
    {
      key: 'EMAIL_TEAM',
      label: 'Email Team',
      color: 'text-blue-600',
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h3 className="font-semibold text-gray-800 mb-4">Team Statistics</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {teams.map((team) => {
          const value = stats[team.key] || {};

          return (
            <div key={team.key} className="border rounded-lg p-4">
              <h4 className={`font-semibold ${team.color}`}>
                {team.label}
              </h4>
              <div className="mt-3 text-sm text-gray-600 space-y-1">
                <p>Resolved: {value.resolved || 0}</p>
                <p>Open: {value.open || 0}</p>
                <p>Average time: {value.avg_time_hours || 0} hours</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TeamStats;