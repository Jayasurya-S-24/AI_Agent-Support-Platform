import { Link } from 'react-router-dom';
import Navbar from '../components/Common/Navbar';

function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl font-bold text-gray-900">
          Smart Support Platform
        </h1>

        <p className="max-w-2xl mx-auto mt-5 text-lg text-gray-600">
          AI-powered e-commerce support that classifies, prioritizes, and routes
          customer complaints efficiently.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            to="/auth/login"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Login
          </Link>

          <Link
            to="/auth/signup"
            className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50"
          >
            Create Account
          </Link>
        </div>
      </main>
    </div>
  );
}

export default HomePage;