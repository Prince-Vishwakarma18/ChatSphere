import React, { useState } from 'react';
import { User, Mail, LockKeyhole, ArrowRight, Camera } from 'lucide-react';
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import { setAuthUser, setIsAuthenticated } from '../store/slice/userSlice';
import API from '../services/Api';

function Signup({ setIsLogin, setOpen }) {
  const dispatch = useDispatch();
  const [profileImage, setProfileImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    password: '',
    confirmPassword: '',
    gender: '',
  });

  // Handle Profile Image
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      if (!file.type.startsWith('image/')) {
        toast.error('Please select a valid image');
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        return;
      }

      if (preview) URL.revokeObjectURL(preview);

      setProfileImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // Handle Signup
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLoading) return;

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setIsLoading(true);

    try {
      const data = new FormData();

      data.append('fullName', formData.fullName);
      data.append('username', formData.username);
      data.append('password', formData.password);
      data.append('confirmPassword', formData.confirmPassword);
      data.append('gender', formData.gender);

      if (profileImage) {
        data.append('profilePic', profileImage);
      }

      const res = await API.post('/auth/signup', data);

      if (res.data.success) {
        dispatch(setAuthUser(res.data.user));
        dispatch(setIsAuthenticated(true));
        toast.success('Signup successful!');

        setOpen?.(false);
      } else {
        toast.error(res.data.message || 'Signup failed');
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Error in signup');
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-sm">
      {/* Profile Image */}
      <div className="mb-3 flex flex-col items-center">
        <label
          htmlFor="profileImage"
          className="group relative flex h-24 w-24 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-gray-600 bg-[#121A29] transition hover:border-blue-500"
        >
          {preview ? (
            <img
              src={preview}
              alt="Profile preview"
              className="h-full w-full object-cover"
            />
          ) : (
            <User size={35} className="text-gray-500" />
          )}

          <div className="absolute bottom-0 flex w-full justify-center bg-black/60 py-1">
            <Camera size={16} className="text-white" />
          </div>
        </label>

        <input
          id="profileImage"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="hidden"
        />

        <p className="mt-2 text-xs text-gray-400">
          {profileImage ? profileImage.name : 'Choose profile picture'}
        </p>
      </div>

      {/* Signup Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Full Name */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Full Name
          </label>

          <div className="flex items-center gap-3 rounded-xl border border-gray-700/70 bg-[#121A29] px-4 transition focus-within:border-blue-500">
            <User size={19} className="shrink-0 text-gray-500" />

            <input
              type="text"
              value={formData.fullName}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  fullName: e.target.value,
                })
              }
              placeholder="Enter your full name"
              required
              className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
            />
          </div>
        </div>

        {/* Username */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Username
          </label>

          <div className="flex items-center gap-3 rounded-xl border border-gray-700/70 bg-[#121A29] px-4 transition focus-within:border-blue-500">
            <Mail size={19} className="shrink-0 text-gray-500" />

            <input
              type="text"
              value={formData.username}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  username: e.target.value,
                })
              }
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

          <div className="flex items-center gap-3 rounded-xl border border-gray-700/70 bg-[#121A29] px-4 transition focus-within:border-blue-500">
            <LockKeyhole size={19} className="shrink-0 text-gray-500" />

            <input
              type="password"
              value={formData.password}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  password: e.target.value,
                })
              }
              placeholder="Create password"
              required
              className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
            />
          </div>
        </div>

        {/* Confirm Password */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Confirm Password
          </label>

          <div className="flex items-center gap-3 rounded-xl border border-gray-700/70 bg-[#121A29] px-4 transition focus-within:border-blue-500">
            <LockKeyhole size={19} className="shrink-0 text-gray-500" />

            <input
              type="password"
              value={formData.confirmPassword}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  confirmPassword: e.target.value,
                })
              }
              placeholder="Confirm your password"
              required
              className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
            />
          </div>
        </div>

        {/* Gender */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Gender
          </label>

          <div className="rounded-xl border border-gray-700/70 bg-[#121A29] px-4 transition focus-within:border-blue-500">
            <select
              value={formData.gender}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  gender: e.target.value,
                })
              }
              required
              className="h-12 w-full bg-transparent text-sm text-white outline-none"
            >
              <option value="" disabled className="bg-[#121A29]">
                Select your gender
              </option>

              <option value="male" className="bg-[#121A29]">
                Male
              </option>

              <option value="female" className="bg-[#121A29]">
                Female
              </option>

              <option value="other" className="bg-[#121A29]">
                Other
              </option>
            </select>
          </div>
        </div>

        {/* Create Account */}
        <button
          type="submit"
          disabled={isLoading}
          className="group flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-blue-600 text-sm font-semibold text-white transition hover:bg-blue-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? 'Creating Account...' : 'Create Account'}

          {!isLoading && (
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          )}
        </button>
      </form>

      {/* Sign In */}
      <p className="mt-5 text-center text-sm text-gray-400">
        Already have an account?{' '}
        <button
          type="button"
          onClick={() => setIsLogin(true)}
          className="font-semibold text-blue-400 transition hover:text-blue-300"
        >
          Sign In
        </button>
      </p>
    </div>
  );
}

export default Signup;
