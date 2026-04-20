import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, CreditCard, Award, Plus, Trash2 } from 'lucide-react';

export default function Dashboard() {
  const [scores, setScores] = useState([
    { id: '1', value: 72, course: 'Pebble Beach', date: '2026-04-10' },
    { id: '2', value: 75, course: 'Augusta National', date: '2026-04-05' },
  ]);

  const [newScore, setNewScore] = useState({ value: '', course: '', date: '' });

  const handleAddScore = (e) => {
    e.preventDefault();
    if (scores.length >= 5) {
      alert('Only your last 5 scores are kept. The oldest will be replaced.');
      setScores(prev => {
        const sorted = [...prev, { id: Date.now().toString(), ...newScore }].sort((a,b) => new Date(b.date) - new Date(a.date));
        return sorted.slice(0, 5);
      });
    } else {
      setScores(prev => [{ id: Date.now().toString(), ...newScore }, ...prev].sort((a,b) => new Date(b.date) - new Date(a.date)));
    }
    setNewScore({ value: '', course: '', date: '' });
  };

  const removeScore = (id) => {
    setScores(prev => prev.filter(s => s.id !== id));
  };

  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold mb-2">Welcome back, Golfer.</h1>
          <p className="text-gray-400">Here's your latest performance and subscription status.</p>
        </div>
        <button className="btn-secondary hidden sm:flex items-center gap-2">
          <CreditCard className="w-4 h-4"/> Manage Subscription
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Stats & Sub */}
        <div className="space-y-8">
          <div className="glass-panel p-6 border-emerald-500/30 border-t-emerald-500 border-t-4">
            <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
              <Award className="text-emerald-400" /> Active Winnings
            </h3>
            <p className="text-4xl font-bold">$1,250.00</p>
            <p className="text-sm text-gray-400 mt-2">Verified payout pending.</p>
            <button className="mt-4 w-full btn-primary py-2 text-sm">Upload Verification ID</button>
          </div>

          <div className="glass-panel p-6">
            <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
              <Activity className="text-cyan-400" /> Current Plan
            </h3>
            <div className="flex justify-between items-center mb-4">
              <p className="text-xl font-bold">Pro Monthly</p>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full">ACTIVE</span>
            </div>
            <p className="text-sm text-gray-400">Renews on May 1st, 2026 for $49.99.</p>
          </div>
        </div>

        {/* Right Column: Score Manager */}
        <div className="lg:col-span-2 glass-panel p-6">
          <h3 className="text-xl font-bold mb-6 border-b border-white/10 pb-4">Recent Scores (Max 5)</h3>
          
          <form onSubmit={handleAddScore} className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
            <input 
              type="number" 
              placeholder="Score" 
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-cyan-400"
              value={newScore.value}
              onChange={e => setNewScore({...newScore, value: e.target.value})}
              required
            />
            <input 
              type="date" 
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-cyan-400"
              value={newScore.date}
              onChange={e => setNewScore({...newScore, date: e.target.value})}
              required
            />
            <input 
              type="text" 
              placeholder="Course Name" 
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-cyan-400"
              value={newScore.course}
              onChange={e => setNewScore({...newScore, course: e.target.value})}
            />
            <button type="submit" className="btn-secondary py-2 flex justify-center items-center gap-2">
              <Plus className="w-4 h-4"/> Add Score
            </button>
          </form>

          <div className="space-y-4">
            {scores.length === 0 ? (
              <p className="text-gray-400 text-center py-6">No scores recorded yet.</p>
            ) : (
              scores.map((score, idx) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={score.id} 
                  className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <div className="flex gap-6 items-center">
                    <div className="text-3xl font-bold text-cyan-400 w-12">{score.value}</div>
                    <div>
                      <h4 className="font-semibold">{score.course || 'Unknown Course'}</h4>
                      <p className="text-sm text-gray-400">{new Date(score.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <button onClick={() => removeScore(score.id)} className="text-gray-400 hover:text-red-400 transition-colors p-2">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
