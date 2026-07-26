import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Lock, Mail, User as UserIcon, Eye, EyeOff } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const { authModalOpen, setAuthModalOpen, login } = useApp();
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [forgotPassword, setForgotPassword] = useState(false);

  if (!authModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    login(email, isSignup ? name : undefined);
    setEmail('');
    setPassword('');
    setName('');
  };

  const handleGoogleLogin = () => {
    login('elena.andersson@nordic.com', 'Elena Andersson');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-[#fbf9f4] dark:bg-[#181b1b] rounded-3xl shadow-2xl overflow-hidden border border-[#e4e2dd] dark:border-zinc-800 p-8">
        {/* Close Button */}
        <button
          onClick={() => setAuthModalOpen(false)}
          className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-zinc-700 dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {forgotPassword ? (
          <div>
            <h3 className="font-serif-heading font-bold text-2xl text-[#171919] dark:text-white mb-2">
              Reset Password
            </h3>
            <p className="text-xs text-zinc-500 mb-6">
              Enter your email address and we'll send you instructions to reset your password.
            </p>

            <form onSubmit={(e) => { e.preventDefault(); setForgotPassword(false); alert('Password reset link sent to ' + email); }}>
              <div className="mb-4">
                <label className="block text-xs font-semibold text-zinc-600 dark:text-zinc-300 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[#e4e2dd] dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:border-[#10B981] outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#10B981] text-white font-semibold rounded-xl text-sm shadow-md hover:bg-[#059669] transition mb-3"
              >
                Send Reset Link
              </button>

              <button
                type="button"
                onClick={() => setForgotPassword(false)}
                className="w-full text-center text-xs text-zinc-500 hover:text-[#10B981] font-medium"
              >
                Back to Login
              </button>
            </form>
          </div>
        ) : (
          <div>
            {/* Header */}
            <div className="text-center mb-6">
              <h3 className="font-serif-heading font-bold text-2xl text-[#171919] dark:text-white">
                {isSignup ? 'Create an Account' : 'Welcome Back'}
              </h3>
              <p className="text-xs text-zinc-500 mt-1">
                {isSignup
                  ? 'Join Nordic Rent for flexible furniture living'
                  : 'Log in to manage your active rentals and orders'}
              </p>
            </div>

            {/* Google Fast Login */}
            <button
              onClick={handleGoogleLogin}
              className="w-full flex items-center justify-center gap-3 py-2.5 px-4 rounded-xl border border-[#e4e2dd] dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition shadow-sm mb-4"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              Continue with Google
            </button>

            <div className="flex items-center gap-3 my-4">
              <span className="flex-grow h-px bg-[#e4e2dd] dark:bg-zinc-800" />
              <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">Or Email</span>
              <span className="flex-grow h-px bg-[#e4e2dd] dark:bg-zinc-800" />
            </div>

            {/* Email Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {isSignup && (
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 dark:text-zinc-300 mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="Elena Andersson"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[#e4e2dd] dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:border-[#10B981] outline-none"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-zinc-600 dark:text-zinc-300 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    placeholder="elena@nordic.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[#e4e2dd] dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:border-[#10B981] outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                    Password
                  </label>
                  {!isSignup && (
                    <button
                      type="button"
                      onClick={() => setForgotPassword(true)}
                      className="text-[11px] text-[#10B981] font-medium hover:underline"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-[#e4e2dd] dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:border-[#10B981] outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-zinc-400 hover:text-zinc-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#10B981] text-white font-semibold text-sm shadow-md hover:bg-[#059669] transition"
              >
                {isSignup ? 'Create Account' : 'Sign In'}
              </button>
            </form>

            <div className="mt-6 text-center text-xs text-zinc-500">
              {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button
                type="button"
                onClick={() => setIsSignup(!isSignup)}
                className="text-[#10B981] font-bold hover:underline ml-1"
              >
                {isSignup ? 'Log In' : 'Sign Up'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
