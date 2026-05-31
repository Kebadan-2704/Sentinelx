import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Eye, EyeOff, ArrowRight, Zap } from 'lucide-react';
import { loginWithEmail, loginAsDemo, resetPassword } from '@/services/authService';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await loginWithEmail(email, password);
      navigate('/app');
    } catch {
      setError('Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemo = async () => {
    setLoading(true);
    setError('');
    try {
      await loginAsDemo();
      navigate('/app');
    } catch {
      setError('Demo account unavailable. Contact admin.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    if (!email) { setError('Enter your email first.'); return; }
    try {
      await resetPassword(email);
      setResetSent(true);
    } catch {
      setError('Could not send reset email.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-sentinel-900 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-accent-cyan/5 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-accent-violet/5 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:32px_32px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md px-6"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-cyan-500/20">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">
            Sentinel<span className="text-accent-cyan">X</span>
          </h1>
          <p className="text-sm text-sentinel-300 mt-1">
            Adaptive Predictive Safety Intelligence
          </p>
        </div>

        {/* Login Form */}
        <div className="glass-card p-8">
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-medium text-sentinel-300 uppercase tracking-wider mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-sentinel-800 border border-white/5
                  text-sentinel-50 text-sm placeholder-sentinel-500
                  focus:outline-none focus:border-accent-cyan/50 focus:ring-1 focus:ring-accent-cyan/20
                  transition-all"
                placeholder="operator@company.com"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-sentinel-300 uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pr-12 rounded-xl bg-sentinel-800 border border-white/5
                    text-sentinel-50 text-sm placeholder-sentinel-500
                    focus:outline-none focus:border-accent-cyan/50 focus:ring-1 focus:ring-accent-cyan/20
                    transition-all"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sentinel-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs text-risk-critical bg-risk-critical/10 px-3 py-2 rounded-lg">
                {error}
              </p>
            )}

            {resetSent && (
              <p className="text-xs text-accent-emerald bg-accent-emerald/10 px-3 py-2 rounded-lg">
                Password reset email sent!
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600
                text-white font-semibold text-sm flex items-center justify-center gap-2
                hover:from-cyan-500 hover:to-blue-500 transition-all
                disabled:opacity-50 disabled:cursor-not-allowed
                shadow-lg shadow-cyan-500/20"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Sign In <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          <div className="mt-4 flex items-center justify-between">
            <button onClick={handleReset} className="text-xs text-sentinel-400 hover:text-accent-cyan transition-colors">
              Forgot password?
            </button>
          </div>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/5" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-sentinel-800 px-3 text-xs text-sentinel-500">OR</span>
            </div>
          </div>

          {/* Demo Access */}
          <button
            onClick={handleDemo}
            disabled={loading}
            className="w-full py-3 rounded-xl border border-accent-cyan/20 bg-accent-cyan/5
              text-accent-cyan font-medium text-sm flex items-center justify-center gap-2
              hover:bg-accent-cyan/10 transition-all disabled:opacity-50"
          >
            <Zap className="w-4 h-4" />
            Try Live Demo
          </button>
        </div>

        <p className="text-center text-xs text-sentinel-500 mt-6">
          Protected by SentinelX Security • Enterprise Grade
        </p>
      </motion.div>
    </div>
  );
}
