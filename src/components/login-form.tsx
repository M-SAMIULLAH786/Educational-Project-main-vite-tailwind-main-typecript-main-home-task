import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/hooks/reduxHooks';
import { loginThunk } from '@/store/authSlice';
import { isValidGmail } from '@/utils/validators';

interface Props {
  onSuccess?: () => void;
}

const initialForm = { email: '', password: '' };

export const LoginForm: React.FC<Props> = ({ onSuccess }) => {
  const dispatch = useAppDispatch();
  const authState = useAppSelector((s) => s.auth);
  const [form, setForm] = useState(initialForm);
  const [localError, setLocalError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const updateField = (k: string, v: string) => {
    setForm((prev) => ({ ...prev, [k]: v }));
    setLocalError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Client validation
    if (!form.email.trim() || !form.password.trim()) {
      setLocalError('Email and password are required');
      return;
    }
    if (!isValidGmail(form.email)) {
      setLocalError('Email must be a valid Gmail address (example@gmail.com)');
      return;
    }

    const resultAction = await dispatch(
      loginThunk({ email: form.email.trim(), password: form.password })
    );

    if (loginThunk.fulfilled.match(resultAction)) {
      onSuccess?.();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 p-6 rounded-xl bg-white dark:bg-zinc-900 shadow"
    >
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
        Sign In
      </h2>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium">Gmail</label>
        <input
          type="email"
          value={form.email}
          onChange={(e) => updateField('email', e.target.value)}
          placeholder="yourname@gmail.com"
          className="border rounded px-3 py-2 focus:outline-none focus:ring w-full bg-white dark:bg-zinc-800"
          autoComplete="email"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium">Password</label>
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            value={form.password}
            onChange={(e) => updateField('password', e.target.value)}
            placeholder="••••••••"
            className="border rounded px-3 py-2 pr-10 focus:outline-none focus:ring w-full bg-white dark:bg-zinc-800"
            autoComplete="current-password"
          />
          <button
            type="button"
            onClick={() => setShowPassword((p) => !p)}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-500 hover:text-gray-700"
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>
      </div>

      {(localError || authState.error) && (
        <div className="text-sm text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded">
          {localError || authState.error}
        </div>
      )}

      <button
        type="submit"
        disabled={authState.status === 'loading'}
        className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium px-4 py-2 rounded transition"
      >
        {authState.status === 'loading' ? 'Signing in...' : 'Login'}
      </button>

      <div className="text-xs text-gray-500">
        Demo note: Only Gmail addresses are accepted by client validation.
      </div>
    </form>
  );
};