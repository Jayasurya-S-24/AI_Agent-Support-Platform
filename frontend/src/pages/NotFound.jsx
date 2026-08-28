import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center text-center">
      <div>
        <h1 className="text-7xl font-bold text-gray-800">404</h1>
        <p className="mt-3 text-gray-600">Page not found.</p>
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

export default NotFound;