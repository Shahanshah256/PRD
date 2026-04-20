import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Users, ArrowRight, ShieldCheck, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <div className="relative pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
          <div className="absolute top-40 -left-40 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8"
          >
            Elevate Your Game. <br />
            <span className="gradient-text">Win the Jackpot.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-2xl mx-auto text-xl text-gray-400 mb-10"
          >
            Join the most exclusive golf subscription platform. Track your scores, 
            enter monthly draws, win massive prize pools, and contribute to charity.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <button 
              onClick={() => navigate('/dashboard')}
              className="btn-primary flex items-center justify-center gap-2 text-lg"
            >
              Start Free Trial <ArrowRight className="w-5 h-5" />
            </button>
            <button className="btn-secondary text-lg">
              View Leaderboard
            </button>
          </motion.div>
        </div>
      </div>

      {/* Features */}
      <div className="py-24 bg-gray-900 bg-opacity-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Trophy className="w-8 h-8 text-emerald-400" />}
              title="Massive Prize Pools"
              desc="Win 40%, 35%, or 25% splits of our rolling jackpot every single month."
            />
            <FeatureCard 
              icon={<Heart className="w-8 h-8 text-pink-400" />}
              title="Drive for Charity"
              desc="A minimum of 10% of all monthly pools goes directly to vetted charities."
            />
            <FeatureCard 
              icon={<ShieldCheck className="w-8 h-8 text-cyan-400" />}
              title="Verified Winnings"
              desc="Submit your proof of scores to unlock withdrawals instantly and securely."
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="glass-panel p-8 text-center sm:text-left flex flex-col items-center sm:items-start"
    >
      <div className="p-3 bg-white bg-opacity-5 rounded-2xl mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-gray-400 leading-relaxed">{desc}</p>
    </motion.div>
  );
}
