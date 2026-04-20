import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Users, DollarSign, Heart, AlertCircle } from 'lucide-react';

export default function Admin() {
  const [jackpot, setJackpot] = useState(15000);
  const [drawResult, setDrawResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleRunDraw = () => {
    setLoading(true);
    setTimeout(() => {
      const distributed = jackpot * 0.90;
      const charity = jackpot * 0.10;
      setDrawResult({
        w1: distributed * 0.40,
        w2: distributed * 0.35,
        w3: distributed * 0.25,
        charity: charity,
        winners: [
          'John D. (Pebble Beach)',
          'Sarah M. (Augusta)',
          'Mike R. (St. Andrews)'
        ]
      });
      setJackpot(10000); // Reset base jackpot
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold mb-2">Admin Control Panel</h1>
        <p className="text-gray-400">Manage draws, verify winners, and view high-level analytics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard icon={<DollarSign/>} title="Current Jackpot" value={`$${jackpot.toLocaleString()}`} color="text-emerald-400" />
        <StatCard icon={<Users/>} title="Active Subs" value="1,240" color="text-cyan-400" />
        <StatCard icon={<Heart/>} title="Charity Raised" value="$42,500" color="text-pink-400" />
        <StatCard icon={<AlertCircle/>} title="Pending Verifications" value="12" color="text-yellow-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-panel p-8">
          <h2 className="text-2xl font-bold mb-4 border-b border-white/10 pb-4">Monthly Draw Engine</h2>
          <p className="text-gray-400 mb-6">
            Running the draw will statically lock the current jackpot, distribute 90% among 3 winners (40/35/25), and donate 10% to the selected charity.
          </p>
          
          <button 
            onClick={handleRunDraw}
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold rounded-xl shadow-lg hover:shadow-orange-500/50 transition-all flex justify-center items-center gap-3 disabled:opacity-50"
          >
            {loading ? 'Simulating Draw Algorithm...' : <><Play /> Execute Monthly Draw</>}
          </button>

          {drawResult && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl"
            >
              <h3 className="text-emerald-400 font-bold mb-2">Draw Successful!</h3>
              <ul className="text-sm space-y-2 text-gray-300">
                <li><span className="font-bold text-white">1st Place ({drawResult.winners[0]}):</span> ${drawResult.w1.toLocaleString()}</li>
                <li><span className="font-bold text-white">2nd Place ({drawResult.winners[1]}):</span> ${drawResult.w2.toLocaleString()}</li>
                <li><span className="font-bold text-white">3rd Place ({drawResult.winners[2]}):</span> ${drawResult.w3.toLocaleString()}</li>
                <li className="mt-2 pt-2 border-t border-emerald-500/30">
                  <span className="font-bold text-pink-400">Charity Donation:</span> ${drawResult.charity.toLocaleString()}
                </li>
              </ul>
            </motion.div>
          )}
        </div>

        <div className="glass-panel p-8">
          <h2 className="text-2xl font-bold mb-4 border-b border-white/10 pb-4">Pending Verifications</h2>
          <p className="text-gray-400 mb-6">Users claiming their prize pool must upload verifiable scorecards.</p>
          
          <div className="space-y-4">
            {[1,2,3].map((item) => (
              <div key={item} className="flex justify-between items-center p-4 bg-white/5 rounded-xl">
                <div>
                  <h4 className="font-semibold text-white">User {100 + item}</h4>
                  <p className="text-sm text-gray-400">Prize Claim: $1,250</p>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-md text-sm hover:bg-cyan-500/30">View Proof</button>
                  <button className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-md text-sm hover:bg-emerald-500/30">Approve</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, color }) {
  return (
    <div className="glass-panel p-6 flex items-center gap-4">
      <div className={`p-3 bg-white/5 rounded-xl ${color}`}>
        {icon}
      </div>
      <div>
        <h4 className="text-gray-400 text-sm font-medium mb-1">{title}</h4>
        <p className={`text-2xl font-bold text-white`}>{value}</p>
      </div>
    </div>
  );
}
