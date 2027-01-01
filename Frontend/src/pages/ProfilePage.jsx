import React, { useEffect, useRef, useState } from 'react';
import { Camera, UserRound, Save, X, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import { setAuthUser } from '../store/slice/userSlice';
import API from '../services/Api';

function ProfilePage() {
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { authUser } = useSelector((state) => state.user);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState(authUser?.username || '');
  const [profilePicture, setProfilePicture] = useState(null);
  const [preview, setPreview] = useState(authUser?.profilePic || '');

  useEffect(() => {
    setName(authUser?.username || '');
    setPreview(authUser?.profilePic || '');
  }, [authUser]);

  // Image validation
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      return toast.error('Please select a valid image');
    }

    if (file.size > 5 * 1024 * 1024) {
      return toast.error('Image must be less than 5MB');
    }

    setProfilePicture(file);
    setPreview(URL.createObjectURL(file));
  };

  // Cleanup preview URL
  useEffect(() => {
    return () => {
      if (preview?.startsWith('blob:')) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  // Update profile
  const handleSave = async () => {
    try {
      const formData = new FormData();

      if (name.trim() !== authUser?.username) {
        formData.append('username', name.trim());
      }

      if (profilePicture) {
        formData.append('profilePicture', profilePicture);
      }

      if ([...formData.entries()].length === 0) {
        return toast.error('No changes detected');
      }

      setLoading(true);

      const { data } = await API.patch('/user/update/', formData);

      if (data.success) {
        // Update Redux user
        dispatch(setAuthUser(data.user));

        setName(data.user.username || '');
        setPreview(data.user.profilePic || '');
        setProfilePicture(null);

        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }

        toast.success('Profile updated successfully');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  // Cancel changes
  const handleCancel = () => {
    setName(authUser?.username || '');
    setProfilePicture(null);
    setPreview(authUser?.profilePic || '');

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-5 md:p-10">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-slate-400 hover:text-white mb-5 transition"
          >
            <ArrowLeft size={22} />
            <span>Back</span>
          </button>

          <h1 className="text-2xl font-bold">Profile Settings</h1>

          <p className="text-slate-400 text-sm mt-2">
            Manage your username and profile picture.
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8">
          {/* Profile Picture */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative">
              <div className="w-32 h-32 rounded-full overflow-hidden bg-slate-800 border-4 border-slate-700 flex items-center justify-center">
                {preview ? (
                  <img
                    src={preview}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <UserRound size={55} className="text-slate-500" />
                )}
              </div>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-1 right-1 bg-indigo-600 hover:bg-indigo-500 p-3 rounded-full border-4 border-slate-900 transition"
              >
                <Camera size={18} />
              </button>
            </div>

            <h2 className="text-lg font-semibold mt-4">
              {name || 'Your Username'}
            </h2>

            <p className="text-sm text-slate-400">Update your profile photo</p>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={handleImageChange}
            />
          </div>

          <hr className="border-slate-800 mb-8" />

          {/* Username Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Username</label>

            <div className="flex items-center gap-3 bg-slate-800 border border-slate-700 rounded-xl px-4 focus-within:border-indigo-500 transition">
              <UserRound size={19} className="text-slate-400" />

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your username"
                className="w-full bg-transparent py-3 outline-none text-white placeholder:text-slate-500"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={handleCancel}
              disabled={loading}
              className="flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-700 hover:bg-slate-800 transition"
            >
              <X size={18} />
              Cancel
            </button>

            <button
              type="button"
              onClick={handleSave}
              disabled={loading || !name.trim()}
              className="flex items-center gap-2 px-2 sm:px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 transition font-medium"
            >
              <Save size={18} />
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
