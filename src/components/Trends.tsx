import { motion } from 'framer-motion';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { Cpu, Leaf, PieChart, Sparkles, TrendingUp } from 'lucide-react';

const data = [
  { name: '2021', search: 30, hybrid: 10 },
  { name: '2022', search: 45, hybrid: 35 },
  { name: '2023', search: 55, hybrid: 50 },
  { name: '2024', search: 65, hybrid: 70 },
  { name: '2025', search: 85, hybrid: 90 },
  { name: '2026', search: 100, hybrid: 100 },
];

const features = [
  { title: "Hybrid & Virtual", icon: <TrendingUp className="w-6 h-6 text-neon-blue" />, desc: "Blend in-person and online for broader reach", val: "85%" },
  { title: "AI Personalization", icon: <Cpu className="w-6 h-6 text-neon-purple" />, desc: "Real-time agendas and micro-events", val: "92%" },
  { title: "Sustainability", icon: <Leaf className="w-6 h-6 text-green-400" />, desc: "Eco-friendly initiatives optimizing costs", val: "78%" },
  { title: "Data & ROI", icon: <PieChart className="w-6 h-6 text-yellow-400" />, desc: "Data-driven decisions for maximum return", val: "95%" },
];

const Trends = () => {
  return (
    <section id="trends" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-neon-blue mb-4 text-sm font-bold tracking-widest uppercase">
            <Sparkles className="w-4 h-4" /> 2026 Industry Insights
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            Current <span className="text-gradient">Trends</span> Dashboard
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Chart Panel */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-8 glass-panel p-6"
          >
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold font-display">Google Trends Analysis</h3>
                <p className="text-sm text-gray-400">Search interest in AI & Hybrid events over time</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-neon-blue"></div>
                  <span className="text-sm text-gray-400">Search Volume</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-neon-purple"></div>
                  <span className="text-sm text-gray-400">Hybrid Growth</span>
                </div>
              </div>
            </div>
            
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorSearch" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00f3ff" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00f3ff" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorHybrid" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#bc13fe" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#bc13fe" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                  <XAxis dataKey="name" stroke="#666" axisLine={false} tickLine={false} />
                  <YAxis stroke="#666" axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="search" stroke="#00f3ff" strokeWidth={3} fillOpacity={1} fill="url(#colorSearch)" />
                  <Area type="monotone" dataKey="hybrid" stroke="#bc13fe" strokeWidth={3} fillOpacity={1} fill="url(#colorHybrid)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel p-5 flex items-center justify-between group hover:border-neon-blue/50 transition-colors hover-target"
              >
                <div className="flex gap-4 items-center">
                  <div className="p-3 bg-white/5 rounded-xl group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">{feature.title}</h4>
                    <p className="text-xs text-gray-400 mt-1 line-clamp-1">{feature.desc}</p>
                  </div>
                </div>
                <div className="text-2xl font-black font-display text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-500">
                  {feature.val}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Trends;
