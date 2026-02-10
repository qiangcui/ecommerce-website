import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mountain, Lock, User, Store } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const result = await login(email, password);
      if (result.success && result.user) {
        if (result.user.role === 'merchant' || result.user.role === 'admin') navigate('/dashboard/merchant');
        else navigate('/dashboard/customer');
      } else {
        setError(result.error || 'Invalid credentials');
      }
    } catch {
      setError('Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  const fillCredentials = (type: 'merchant' | 'customer') => {
    if (type === 'merchant') {
      setEmail('merchant@nordic.com');
      setPassword('admin');
    } else {
      setEmail('customer@nordic.com');
      setPassword('user');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] rounded-full bg-accent/5 blur-3xl"></div>
        <div className="absolute top-[40%] -left-[10%] w-[500px] h-[500px] rounded-full bg-purple-500/5 blur-3xl"></div>
      </div>

      <div className="max-w-md w-full space-y-8 relative z-10 bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-primary p-3 rounded-2xl shadow-lg shadow-primary/30">
              <Mountain className="h-10 w-10 text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-black text-primary font-display">Welcome Back</h2>
          <p className="mt-3 text-sm text-slate-500">
            Access your customer or merchant account
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="space-y-5">
            <div>
              <label htmlFor="email-address" className="block text-sm font-bold text-slate-700 mb-2">Email address</label>
              <input
                id="email-address"
                name="email"
                type="email"
                required
                className="block w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent focus:bg-white transition-all"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-bold text-slate-700 mb-2">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="block w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent focus:bg-white transition-all"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {error && <div className="text-red-500 text-sm font-bold text-center">{error}</div>}

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-accent focus:ring-accent border-gray-300 rounded cursor-pointer"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-600 cursor-pointer select-none">
                Remember me
              </label>
            </div>
            <div className="text-sm">
              <a href="#" className="font-bold text-accent hover:text-sky-600 transition-colors">
                Forgot password?
              </a>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={submitting}
              className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-primary hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-70 disabled:pointer-events-none"
            >
              <Lock className="h-5 w-5 mr-2 opacity-70" />
              {submitting ? 'Signing in…' : 'Sign in'}
            </button>
          </div>
        </form>

        <p className="text-center text-sm text-slate-600">
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="font-bold text-accent hover:text-sky-600 transition-colors">
            Sign up
          </Link>
        </p>

        <div className="mt-8 pt-6 border-t border-slate-100">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center mb-4">Click to auto-fill demo credentials (seed first)</p>
          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => { setEmail('admin@nordic.com'); setPassword('admin'); }}
              className="flex flex-col items-center justify-center p-3 border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-primary transition-all group"
            >
              <Store className="h-5 w-5 text-slate-400 group-hover:text-primary mb-1" />
              <span className="text-xs font-bold text-slate-700">Admin</span>
            </button>
            <button
              type="button"
              onClick={() => fillCredentials('merchant')}
              className="flex flex-col items-center justify-center p-3 border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-primary transition-all group"
            >
              <Store className="h-5 w-5 text-slate-400 group-hover:text-primary mb-1" />
              <span className="text-xs font-bold text-slate-700">Merchant</span>
            </button>
            <button
              type="button"
              onClick={() => fillCredentials('customer')}
              className="flex flex-col items-center justify-center p-3 border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-accent transition-all group"
            >
              <User className="h-5 w-5 text-slate-400 group-hover:text-accent mb-1" />
              <span className="text-xs font-bold text-slate-700">Customer</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
