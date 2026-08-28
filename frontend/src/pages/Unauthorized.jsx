import { Link } from 'react-router-dom';

function Unauthorized() {
  return (
    <div className="min-h-screen flex items-center justify-center text-center">
      <div>
        <h1 className="text-7xl font-bold text-red-600">403</h1>
        <p className="mt-3 text-gray-600">
          You are not authorized to access this page.
        </p>
        <Link
          to="/"
          className="inline-block mt-6 px-5 py-2 bg-blue-600 text-white rounded"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}

export default Unauthorized;