import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { assets } from '../assets/assets';
import type { AuthApi } from '../hooks/useAuth';

interface LoginPageProps {
  setActivePage: (page: string) => void;
  onLogin: AuthApi['login'];
}

const LoginPage = ({ setActivePage, onLogin }: LoginPageProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.message ?? 'Login failed.');
        return;
      }

      onLogin(data.user, data.token, remember);
      setActivePage('Header'); // go to the home page
    } catch {
      setError('Cannot reach the server. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full min-h-[calc(100vh-115px)] overflow-hidden flex items-center">
      {/* Background Image */}
      <img
        src={assets.Login_Hero}
        alt="Login Background"
        className="absolute inset-0 w-full h-full object-cover object-top"
      />
      <div className="absolute inset-0 bg-black/50" />

      {/*main container*/}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-6 md:px-12 py-10 flex flex-col lg:flex-row items-center justify-between gap-12">
        
        {/*left container*/}
        <div className="text-white max-w-lg text-center lg:text-left">
          <p className="text-purple-400 text-xs md:text-sm font-bold tracking-widest uppercase mb-3">
            WELCOME BACK
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
            Login to <span className="text-purple-500">Melody Mart</span>
          </h1>
          <p className="text-gray-300 mt-4 text-base sm:text-lg">
            Continue your musical journey with us.
          </p>
        </div>

        {/*right container*/}
        <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8 sm:p-10 text-gray-800">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-8">
            Login Account
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Row */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-center shrink-0 text-gray-700">
                <Mail className="w-5 h-5" />
              </div>
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition"
              />
            </div>

            {/* Password Row */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-center shrink-0 text-gray-700">
                <Lock className="w-5 h-5" />
              </div>
              <div className="relative w-full">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full h-12 pl-4 pr-11 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-xs sm:text-sm pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-gray-700 font-medium">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 accent-purple-600 rounded cursor-pointer"
                />
                <span>Remember Me</span>
              </label>

              <a
                href="#forgot"
                className="text-purple-600 hover:text-purple-700 font-semibold"
              >
                Forgot Password?
              </a>
            </div>

            {/* Error message */}
            {error && <p className="text-sm font-semibold text-red-600 text-center">{error}</p>}

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="disabled:opacity-60 w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold text-base shadow-lg shadow-purple-500/30 transition cursor-pointer mt-2"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          {/* Register Link */}
          <p className="text-center text-xs sm:text-sm text-gray-600 mt-6">
            Don&apos;t have an account?{' '}
            <a
              href="#register"
              onClick={(e) => {
                e.preventDefault();
                setActivePage('Signup');
              }}
              className="text-purple-600 hover:text-purple-700 font-bold"
            >
              Register here
            </a>
          </p>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;
