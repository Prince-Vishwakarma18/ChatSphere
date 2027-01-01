import { useState } from 'react';
import { Link } from 'react-router-dom';

import {
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  Zap,
  Users,
} from 'lucide-react';

import AuthDrawer from '../components/AuthDrawer';

const HomePage = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="min-h-screen bg-[#0B0F19] text-white overflow-hidden">
        <nav className="flex items-center justify-between px-6 py-6">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-violet-600 p-2 rounded-xl">
              <MessageCircle size={24} />
            </div>

            <span className="text-2xl font-bold tracking-wide">ChatSphere</span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="px-5 md:px-7 py-2 rounded-lg bg-blue-600 text-gray-300 hover:text-white transition font-bold text-lg"
          >
            Login
          </button>
        </nav>

        {/* Hero Section */}
        <section className="min-h-[80vh] flex items-center justify-center px-6 md:px-16">
          <div className="max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm mb-8">
              <span className="w-2 h-2 rounded-full bg-green-400" />
              Connect. Chat. Stay Together.
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight">
              Conversations that
              <span className="block bg-blue-400 from-violet-400 to-blue-400 bg-clip-text text-transparent">
                bring people closer.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-2xl mx-auto text-gray-400 text-base md:text-lg leading-relaxed">
              Welcome to ChatSphere — a simple and seamless way to connect with
              your friends. Share messages, exchange moments, and stay connected
              in real time.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-violet-600 hover:bg-violet-700 font-semibold transition shadow-lg shadow-violet-600/20"
              >
                Get Started
                <ArrowRight size={20} />
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-5 sm:mt-20 mb-5 sm:mb-20">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <Zap className="mx-auto text-violet-400" size={28} />
                <h3 className="mt-4 font-semibold">Real-time Chat</h3>
                <p className="mt-2 text-sm text-gray-400">
                  Instant messaging without delays.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <Users className="mx-auto text-blue-400" size={28} />

                <h3 className="mt-4 font-semibold">Stay Connected</h3>

                <p className="mt-2 text-sm text-gray-400">
                  Connect and chat with your friends.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <ShieldCheck className="mx-auto text-green-400" size={28} />

                <h3 className="mt-4 font-semibold">Secure Access</h3>

                <p className="mt-2 text-sm text-gray-400">
                  Sign in to access your conversations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center py-6 border-t border-white/5 text-gray-500 text-sm">
          © {new Date().getFullYear()} ChatSphere. All rights reserved.
        </footer>
      </div>

      {/* Authentication Drawer */}
      <AuthDrawer open={open} setOpen={setOpen} />
    </>
  );
};

export default HomePage;
