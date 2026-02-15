import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    const isLoginSuccessful = true;

    if (isLoginSuccessful) {
      navigate('/');
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center relative overflow-hidden">
      {/* Back Button */}
      <div className="absolute top-4 left-4 z-10">
        <Link
          to="/"
          className="text-white hover:text-gray-200 text-sm font-medium flex items-center"
        >
          <span className="text-xl mr-1">←</span> Back to Home
        </Link>
      </div>

      <div className="bg-white/30 backdrop-blur-lg border border-white/20 shadow-2xl rounded-xl max-w-md w-full p-8 sm:p-10 space-y-6 text-white">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white drop-shadow">
            Sign in to your account
          </h2>
          <p className="mt-2 text-sm">
            Or{' '}
            <Link to="/register" className="text-indigo-200 hover:text-white underline">
              create a new account
            </Link>
          </p>
        </div>

        {error && (
          <div className="bg-red-100 text-red-800 p-3 rounded-md text-sm">
            {error}
          </div>
        )}

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="mt-1 w-full px-4 py-2 rounded-lg border border-white/40 bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="mt-1 w-full px-4 py-2 rounded-lg border border-white/40 bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white"
              placeholder="••••••••"
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="form-checkbox text-indigo-600"
              />
              <span>Remember me</span>
            </label>
            <a href="#" className="text-indigo-200 hover:text-white underline">
              Forgot your password?
            </a>
          </div>

          <button
            type="submit"
            className="w-full bg-white text-indigo-600 font-semibold py-2 rounded-lg transition-all hover:bg-indigo-100 shadow-md"
          >
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
