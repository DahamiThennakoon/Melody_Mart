import { useState } from 'react';
import { User, Mail, Lock, Eye, EyeOff, Check } from 'lucide-react';
import { assets } from '../assets/assets';

interface RegisterPageProps {
  setActivePage: (page: string) => void;
}

const RegisterPage = ({ setActivePage }: RegisterPageProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Update the matching field while the user types
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName,
          email: form.email,
          password: form.password,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.message ?? 'Registration failed.');
        return;
      }

      window.alert('Account created! Please log in.');
      setActivePage('Login');
    } catch {
      setError('Cannot reach the server. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full min-h-[calc(100vh-115px)] overflow-hidden flex items-center">
      {/* Background Image & Dark Overlay */}
      <img
        src={assets.Login_Hero}
        alt="Register Background"
        className="absolute inset-0 w-full h-full object-cover object-top"
      />
      <div className="absolute inset-0 bg-black/50" />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-6 md:px-12 py-10 flex flex-col lg:flex-row items-center justify-between gap-12">
        
        {/*Left container*/}
        <div className="text-white max-w-lg text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
            Join <span className="text-purple-400">Melody Mart</span>
          </h1>
          <p className="text-gray-300 mt-3 text-base sm:text-lg leading-relaxed">
            Create your account and unlock <br className="hidden sm:block" />
            a world of music.
          </p>

          {/* Feature Checklist */}
          <ul className="mt-8 space-y-4 inline-block text-left">
            <li className="flex items-center gap-3.5 text-sm sm:text-base text-gray-200 font-medium">
              <span className="w-6 h-6 rounded-full bg-purple-600/40 border border-purple-400/50 flex items-center justify-center text-purple-300 shrink-0">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </span>
              <span>Shop &amp; Rent Instruments</span>
            </li>

            <li className="flex items-center gap-3.5 text-sm sm:text-base text-gray-200 font-medium">
              <span className="w-6 h-6 rounded-full bg-purple-600/40 border border-purple-400/50 flex items-center justify-center text-purple-300 shrink-0">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </span>
              <span>Sell Your Instruments</span>
            </li>

            <li className="flex items-center gap-3.5 text-sm sm:text-base text-gray-200 font-medium">
              <span className="w-6 h-6 rounded-full bg-purple-600/40 border border-purple-400/50 flex items-center justify-center text-purple-300 shrink-0">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </span>
              <span>Get Exclusive Deals</span>
            </li>
          </ul>
        </div>

        {/*Right container*/}
        <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8 sm:p-10 text-gray-800">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-7">
            Create Account
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name Row */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-center shrink-0 text-gray-700">
                <User className="w-5 h-5" />
              </div>
              <input
                type="text"
                placeholder="Full Name"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                required
                className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition"
              />
            </div>

            {/* Email Row */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-center shrink-0 text-gray-700">
                <Mail className="w-5 h-5" />
              </div>
              <input
                type="email"
                placeholder="Email Address"
                name="email"
                value={form.email}
                onChange={handleChange}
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
                  placeholder="Password (8+ characters)"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  minLength={8}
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

            {/* Confirm Password Row */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-center shrink-0 text-gray-700">
                <Lock className="w-5 h-5" />
              </div>
              <div className="relative w-full">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Confirm Password"
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                  className="w-full h-12 pl-4 pr-11 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 cursor-pointer"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Error message */}
            {error && <p className="text-sm font-semibold text-red-600 text-center">{error}</p>}

            {/* Register Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="disabled:opacity-60 w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold text-base shadow-lg shadow-purple-500/30 transition cursor-pointer mt-2"
            >
              {loading ? 'Creating account...' : 'Register'}
            </button>
          </form>

          {/* Login Switch Link */}
          <p className="text-center text-xs sm:text-sm text-gray-600 mt-6">
            Already have an account?{' '}
            <a
              href="#login"
              onClick={(e) => {
                e.preventDefault();
                setActivePage('Login');
              }}
              className="text-purple-600 hover:text-purple-700 font-bold"
            >
              Login here
            </a>
          </p>
        </div>

      </div>
    </div>
  );
};

export default RegisterPage;