import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Home,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';

export const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { register: registerUser, isLoading } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const passwordValue = watch('password');

  const onSubmit = async (data) => {
    try {
      await registerUser({
        fullName: data.fullName,
        email: data.email,
        password: data.password,
      });
      toast.success('Account created successfully! Please sign in to continue.');
      navigate('/login');
    } catch (err) {
      toast.error(err.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Left Brand Column */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-[54%] relative overflow-hidden bg-gradient-to-br from-emerald-600 via-teal-600 to-blue-700 p-12 text-white flex-col justify-between">
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20">
            <Home className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight">RoomLedger</h1>
            <p className="text-xs text-emerald-100">Room Rent & Expense Tracker</p>
          </div>
        </div>

        <div className="relative z-10 max-w-lg space-y-6">
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight">
            Bring clarity to shared flat expenses in minutes.
          </h2>
          <p className="text-base text-emerald-50 leading-relaxed">
            Create your local demo profile to start logging monthly rent, electricity bills, water charges, WiFi, and groceries with automatic totals.
          </p>

          <ul className="space-y-3 pt-2">
            {[
              'Automatic totals for Rent, Electricity, Water, Food & Others',
              'Interactive bar, pie, and trend charts with Recharts',
              'Powerful search, filter, sort, pagination & CSV export',
              '100% frontend mock storage — no backend setup required',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-white/95">
                <CheckCircle2 className="h-5 w-5 text-emerald-200 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 text-xs text-emerald-100/90">
          Mock Authentication Only • Data stays inside your browser
        </div>
      </div>

      {/* Right Form Column */}
      <div className="flex flex-1 items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md space-y-6">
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
              Create your account
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Register below to manage your shared room expenses effortlessly.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="card p-6 sm:p-7 space-y-4"
            noValidate
          >
            <Input
              label="Full Name"
              type="text"
              placeholder="e.g. Aarav Sharma"
              icon={User}
              required
              error={errors.fullName?.message}
              {...register('fullName', {
                required: 'Full name is required.',
                minLength: {
                  value: 2,
                  message: 'Name must be at least 2 characters.',
                },
              })}
            />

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
              placeholder="Minimum 6 characters"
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

            <Input
              label="Confirm Password"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Re-enter your password"
              icon={Lock}
              required
              error={errors.confirmPassword?.message}
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={
                    showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'
                  }
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              }
              {...register('confirmPassword', {
                required: 'Please confirm your password.',
                validate: (val) =>
                  val === passwordValue || 'Passwords do not match.',
              })}
            />

            <div className="pt-2">
              <Button
                type="submit"
                variant="emerald"
                isLoading={isLoading}
                className="w-full"
                size="lg"
              >
                <span>Create Account</span>
                {!isLoading && <ArrowRight className="h-4 w-4" />}
              </Button>
            </div>
          </form>

          <p className="text-center text-sm text-slate-600">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
            >
              Sign in instead
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
