import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Home,
  ArrowRight,
  ShieldCheck,
  PieChart,
  Users,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';

export const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from?.pathname || '/dashboard';

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: localStorage.getItem('roomledger_remember_email') || '',
      password: '',
      rememberMe: Boolean(localStorage.getItem('roomledger_remember_email')),
    },
  });

  const onSubmit = async (data) => {
    try {
      const user = await login({ email: data.email, password: data.password });
      if (data.rememberMe) {
        localStorage.setItem('roomledger_remember_email', data.email);
      } else {
        localStorage.removeItem('roomledger_remember_email');
      }
      toast.success(`Welcome back, ${user.fullName}!`);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      toast.error(err.message || 'Unable to sign in. Please try again.');
    }
  };

  const handleFillDemo = () => {
    setValue('email', 'aarav.sharma@roomledger.in', { shouldValidate: true });
    setValue('password', 'password123', { shouldValidate: true });
    setValue('rememberMe', true);
    toast.info('Demo credentials filled. Click Sign In to continue.');
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (!resetEmail.trim() || !/^\S+@\S+\.\S+$/.test(resetEmail)) {
      toast.error('Please enter a valid email address.');
      return;
    }
    toast.success(`Password reset link sent to ${resetEmail} (mock demo).`);
    setResetEmail('');
    setForgotOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Left Feature Showcase Panel */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-[54%] relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-emerald-600 p-12 text-white flex-col justify-between">
        <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20">
            <Home className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight">RoomLedger</h1>
            <p className="text-xs text-blue-100">Room Rent & Expense Tracker</p>
          </div>
        </div>

        <div className="relative z-10 max-w-lg space-y-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-sm border border-white/20">
            <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
            Smart Shared Living Finance
          </span>
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight">
            Track room rent, bills & groceries without spreadsheets.
          </h2>
          <p className="text-base text-blue-100 leading-relaxed">
            A clean, responsive workspace for roommates to record expenses, monitor monthly budgets, visualize category spending, and export reports in seconds.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            {[
              { icon: PieChart, title: 'Live Charts', desc: 'Auto-updating visuals' },
              { icon: Users, title: 'Roommate Log', desc: 'Track who paid what' },
              { icon: ShieldCheck, title: 'Local Storage', desc: 'Zero setup required' },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm border border-white/15"
              >
                <Icon className="h-5 w-5 text-emerald-300 mb-2" />
                <p className="text-sm font-semibold">{title}</p>
                <p className="text-xs text-blue-100 mt-0.5">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-xs text-blue-100/90">
          Frontend UI Demo • Powered by React, Vite, Tailwind CSS & Recharts
        </div>
      </div>

      {/* Right Login Form Panel */}
      <div className="flex flex-1 items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md space-y-6">
          {/* Mobile Brand Header */}
          <div className="flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-emerald-500 text-white shadow-sm">
              <Home className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-extrabold tracking-tight text-slate-900">
                Room<span className="text-blue-600">Ledger</span>
              </p>
              <p className="text-xs text-slate-500">Room Rent & Expense Tracker</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Sign in to your account
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Welcome back! Enter your credentials to access your expense dashboard.
            </p>
          </div>

          {/* Demo Hint Banner */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 px-4 py-3">
            <div className="text-xs text-blue-800">
              <p className="font-semibold">Quick Demo Access</p>
              <p className="text-blue-600 mt-0.5">Any valid email & 6+ char password works.</p>
            </div>
            <button
              type="button"
              onClick={handleFillDemo}
              className="shrink-0 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-blue-700 shadow-sm ring-1 ring-blue-200 transition hover:bg-blue-600 hover:text-white"
            >
              Fill Demo
            </button>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="card p-6 sm:p-7 space-y-5"
            noValidate
          >
            <Input
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              icon={Mail}
              required
              error={errors.email?.message}
              {...register('email', {
                required: 'Email address is required.',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Please enter a valid email address.',
                },
              })}
            />

            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              icon={Lock}
              required
              error={errors.password?.message}
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              }
              {...register('password', {
                required: 'Password is required.',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters.',
                },
              })}
            />

            <div className="flex items-center justify-between gap-2">
              <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  {...register('rememberMe')}
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                onClick={() => setForgotOpen(true)}
                className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <Button
              type="submit"
              isLoading={isLoading}
              className="w-full"
              size="lg"
            >
              <span>Sign In</span>
              {!isLoading && <ArrowRight className="h-4 w-4" />}
            </Button>
          </form>

          <p className="text-center text-sm text-slate-600">
            Don&apos;t have an account?{' '}
            <Link
              to="/register"
              className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>

      {/* Forgot Password Mock Modal */}
      <Modal
        isOpen={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Reset Password"
        subtitle="Enter your email to receive a mock reset confirmation."
        maxWidth="sm"
      >
        <form onSubmit={handleForgotSubmit} className="space-y-4">
          <Input
            label="Email Address"
            type="email"
            placeholder="aarav.sharma@roomledger.in"
            icon={Mail}
            value={resetEmail}
            onChange={(e) => setResetEmail(e.target.value)}
            required
          />
          <div className="flex justify-end gap-2.5 pt-2">
            <Button variant="secondary" onClick={() => setForgotOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Send Reset Link</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
