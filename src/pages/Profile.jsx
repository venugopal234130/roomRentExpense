import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Shield,
  Save,
  Eye,
  EyeOff,
  Lock,
  RotateCcw,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useExpenses } from '../hooks/useExpenses';
import { formatDate, formatCurrency } from '../utils/formatCurrency';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';

export const Profile = () => {
  const { user, updateProfile, changePassword, isLoading } = useAuth();
  const { summary, resetDemoData } = useExpenses();

  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);

  const {
    register: registerProfile,
    handleSubmit: handleProfileSubmit,
    reset: resetProfileForm,
    formState: { errors: profileErrors },
  } = useForm({
    defaultValues: {
      fullName: user?.fullName || '',
      email: user?.email || '',
      phone: user?.phone || '',
      apartment: user?.apartment || '',
    },
  });

  useEffect(() => {
    resetProfileForm({
      fullName: user?.fullName || '',
      email: user?.email || '',
      phone: user?.phone || '',
      apartment: user?.apartment || '',
    });
  }, [user, resetProfileForm]);

  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    watch: watchPassword,
    reset: resetPasswordForm,
    formState: { errors: passwordErrors },
  } = useForm({
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  const newPasswordVal = watchPassword('newPassword');

  const onSaveProfile = (data) => {
    updateProfile({
      fullName: data.fullName.trim(),
      email: data.email.trim(),
      phone: data.phone.trim(),
      apartment: data.apartment.trim(),
    });
    toast.success('Profile information updated successfully!');
  };

  const onChangePassword = async (data) => {
    try {
      await changePassword({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
      });
      toast.success('Password updated successfully (mock local auth).');
      resetPasswordForm();
    } catch (err) {
      toast.error(err.message || 'Could not update password.');
    }
  };

  const handleResetDemo = () => {
    resetDemoData();
    toast.success('Mock expense dataset reset to initial defaults.');
  };

  const initials = (user?.fullName || 'U')
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="space-y-6">
      {/* Profile Hero Banner */}
      <div className="card overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-500" />
        <div className="px-6 pb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between -mt-12">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-5">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border-4 border-white bg-gradient-to-br from-blue-700 to-emerald-500 text-3xl font-extrabold text-white shadow-lg">
                {initials}
              </div>
              <div className="pb-1">
                <h2 className="text-xl font-bold text-slate-900">
                  {user?.fullName || 'Demo User'}
                </h2>
                <p className="text-sm text-slate-500">{user?.email}</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-blue-500" />
                    Member since {formatDate(user?.createdAt || '2025-08-14')}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-700">
                    Demo Account
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pb-1">
              <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-2 text-center">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                  Entries
                </p>
                <p className="text-sm font-bold text-slate-900">
                  {summary.counts.all}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-2 text-center">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                  Tracked Spend
                </p>
                <p className="text-sm font-bold text-blue-700">
                  {formatCurrency(summary.totalExpenses, { compact: true })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile & Change Password Forms */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Edit Profile Information */}
        <div className="lg:col-span-7">
          <div className="card p-6 space-y-5">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-base font-bold text-slate-900">
                Profile Information
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Update your personal details. Changes are saved to your local browser state.
              </p>
            </div>

            <form
              onSubmit={handleProfileSubmit(onSaveProfile)}
              className="space-y-4"
              noValidate
            >
              <Input
                label="Full Name"
                icon={User}
                required
                error={profileErrors.fullName?.message}
                {...registerProfile('fullName', {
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
                icon={Mail}
                required
                error={profileErrors.email?.message}
                {...registerProfile('email', {
                  required: 'Email address is required.',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Please enter a valid email address.',
                  },
                })}
              />

              <Input
                label="Phone Number"
                type="tel"
                icon={Phone}
                placeholder="+91 98765 43210"
                {...registerProfile('phone')}
              />

              <Input
                label="Apartment / Room Address"
                icon={MapPin}
                placeholder="Flat 302, Greenview Residency"
                {...registerProfile('apartment')}
              />

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() =>
                    resetProfileForm({
                      fullName: user?.fullName || '',
                      email: user?.email || '',
                      phone: user?.phone || '',
                      apartment: user?.apartment || '',
                    })
                  }
                >
                  Cancel
                </Button>
                <Button type="submit" icon={Save}>
                  Save Profile
                </Button>
              </div>
            </form>
          </div>
        </div>

        {/* Security / Change Password & Demo Tools */}
        <div className="lg:col-span-5 space-y-6">
          <div className="card p-6 space-y-5">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Shield className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Change Password
                </h3>
                <p className="text-xs text-slate-500">
                  Mock security UI • Demo password: <code className="text-slate-700 font-semibold">password123</code>
                </p>
              </div>
            </div>

            <form
              onSubmit={handlePasswordSubmit(onChangePassword)}
              className="space-y-4"
              noValidate
            >
              <Input
                label="Current Password"
                type={showCurrentPw ? 'text' : 'password'}
                placeholder="Enter current password"
                icon={Lock}
                required
                error={passwordErrors.currentPassword?.message}
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowCurrentPw((p) => !p)}
                    className="rounded-lg p-1 text-slate-400 hover:text-slate-600"
                    aria-label="Toggle current password visibility"
                  >
                    {showCurrentPw ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                }
                {...registerPassword('currentPassword', {
                  required: 'Current password is required.',
                })}
              />

              <Input
                label="New Password"
                type={showNewPw ? 'text' : 'password'}
                placeholder="Minimum 6 characters"
                icon={Lock}
                required
                error={passwordErrors.newPassword?.message}
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowNewPw((p) => !p)}
                    className="rounded-lg p-1 text-slate-400 hover:text-slate-600"
                    aria-label="Toggle new password visibility"
                  >
                    {showNewPw ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                }
                {...registerPassword('newPassword', {
                  required: 'New password is required.',
                  minLength: {
                    value: 6,
                    message: 'Password must be at least 6 characters.',
                  },
                })}
              />

              <Input
                label="Confirm New Password"
                type={showConfirmPw ? 'text' : 'password'}
                placeholder="Re-enter new password"
                icon={Lock}
                required
                error={passwordErrors.confirmPassword?.message}
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowConfirmPw((p) => !p)}
                    className="rounded-lg p-1 text-slate-400 hover:text-slate-600"
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirmPw ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                }
                {...registerPassword('confirmPassword', {
                  required: 'Please confirm your new password.',
                  validate: (val) =>
                    val === newPasswordVal || 'Passwords do not match.',
                })}
              />

              <Button
                type="submit"
                variant="emerald"
                isLoading={isLoading}
                className="w-full"
              >
                Update Password
              </Button>
            </form>
          </div>

          <div className="card p-5 space-y-3 bg-slate-50/60">
            <h4 className="text-sm font-bold text-slate-900">
              Demo Data Controls
            </h4>
            <p className="text-xs leading-relaxed text-slate-500">
              Restore the original sample room rent and utility records if you want to start fresh.
            </p>
            <Button
              variant="secondary"
              size="sm"
              icon={RotateCcw}
              onClick={handleResetDemo}
            >
              Reset Mock Expenses
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
