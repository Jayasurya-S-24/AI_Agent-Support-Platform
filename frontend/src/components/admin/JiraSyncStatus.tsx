type JiraSyncStatusProps = {
  connected?: boolean;
  lastSync?: string;
  pending?: number;
};

export default function JiraSyncStatus({
  connected = false,
  lastSync = 'Not available',
  pending = 0,
}: JiraSyncStatusProps) {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-800">Jira Sync Status</h3>

        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            connected
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}
        >
          {connected ? 'Connected' : 'Disconnected'}
        </span>
      </div>

      <div className="mt-4 text-sm text-gray-600 space-y-2">
        <p>
          Last sync: <span className="font-medium">{lastSync}</span>
        </p>
        <p>
          Pending sync: <span className="font-medium">{pending}</span>
        </p>
      </div>
    </div>
  );
}