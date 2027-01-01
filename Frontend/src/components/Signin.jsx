import React, { useState } from 'react';
import { LockKeyhole, ArrowRight, User } from 'lucide-react';
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import { setAuthUser, setIsAuthenticated } from '../store/slice/userSlice';
import API from '../services/Api';

function Signin({ setIsLogin }) {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await API.post('/auth/login', formData);
      if (res.data.success) {
        console.log(res.data.user);
        dispatch(setAuthUser(res.data.user));
        dispatch(setIsAuthenticated(true));
      }
      toast.dismiss();
      toast.success('Login successfully');
    } catch (error) {
      toast.dismiss();
      toast.error(error?.response?.data?.message || 'Error in login');
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="w-full max-w-sm">
      {/* Header */}
      <div className="mb-10 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
          <LockKeyhole size={30} />
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-white">
          Welcome Back
        </h1>

        <p className="mt-3 text-sm text-gray-400">
          Sign in to continue to your account.
        </p>
      </div>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Email */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Email Address
          </label>

          <div className="flex items-center gap-3 rounded-xl border border-gray-700/70 bg-[#121A29] px-4 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/10">
            <User size={19} className="shrink-0 text-gray-500" />

            <input
              value={formData.username}
              onChange={(e) =>
                setFormData({ ...formData, username: e.target.value })
              }
              type="text"
              placeholder="Enter your username"
              required
              className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Password
          </label>

          <div className="flex items-center gap-3 rounded-xl border border-gray-700/70 bg-[#121A29] px-4 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/10">
            <LockKeyhole size={19} className="shrink-0 text-gray-500" />

            <input
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              type="password"
              placeholder="Enter your password"
              required
              className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
            />
          </div>
        </div>

        {/* Login Button */}
        <button
          disabled={loading}
          type="submit"
          className="group flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-blue-600 text-sm font-semibold text-white transition hover:bg-blue-500 active:scale-[0.98]"
        >
          {loading ? 'Please wait...' : 'Login'}
          <ArrowRight
            size={18}
            className="transition-transform group-hover:translate-x-1"
          />
        </button>
      </form>

      {/* Signup Link */}
      <p className="mt-8 text-center text-sm text-gray-400">
        Don't have an account?{' '}
        <button
          type="button"
          onClick={() => setIsLogin(false)}
          className="font-semibold text-blue-400 transition hover:text-blue-300"
        >
          Sign Up
        </button>
      </p>

      <p className="mt-10 text-center text-xs text-gray-600">
        Secure login · Your account, your space.
      </p>
    </div>
  );
}

export default Signin;
