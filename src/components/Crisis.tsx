import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, WifiOff, CloudLightning, Activity, ShieldAlert, CheckCircle2 } from 'lucide-react';

const scenarios = [
  {
    id: 'power',
    icon: <CloudLightning />,
    title: 'Power Failure',
    issue: 'Main venue power drops 5 minutes before the CEO keynote.',
    solution: 'Auto-switch to uninterruptible power supply (UPS) and engage backup generator within 10 seconds. Communication team updates app to notify attendees of short pause.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10',
    border: 'border-yellow-400/30'
  },
  {
    id: 'tech',
    icon: <WifiOff />,
    title: 'Internet Outage',
    issue: 'Primary Wi-Fi goes down during a global live stream.',
    solution: 'Failover to secondary 5G cellular network bonding. Hybrid audience receives low-res alternative stream until primary connection is restored. Tech team engaged via walkies.',
    color: 'text-red-400',
    bg: 'bg-red-400/10',
    border: 'border-red-400/30'
  },
  {
    id: 'vendor',
    icon: <ShieldAlert />,
    title: 'Vendor No-Show',
    issue: 'Catering vendor fails to arrive due to an accident.',
    solution: 'Activate emergency backup vendor contract. Deploy secondary food trucks previously kept on standby. Issue digital food vouchers to attendees for nearby partners.',
    color: 'text-orange-400',
    bg: 'bg-orange-400/10',
    border: 'border-orange-400/30'
  },
  {
    id: 'medical',
    icon: <Activity />,
    title: 'Medical Emergency',
    issue: 'Attendee collapses in a crowded session hall.',
    solution: 'On-site medical team deployed in < 2 mins via GPS tracking. Security clears access paths. Automated alert sent to local paramedics. Session gently paused by trained staff.',
    color: 'text-neon-blue',
    bg: 'bg-neon-blue/10',
    border: 'border-neon-blue/30'
  }
];

const Crisis = () => {
  const [activeScenario, setActiveScenario] = useState<string | null>(null);

  return (
    <section id="crisis" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-red-500 mb-4 text-sm font-bold tracking-widest uppercase border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
            <AlertTriangle className="w-4 h-4" /> System Warning
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            <span className="text-gradient from-red-500 to-orange-500">Crisis Management</span> Scenarios
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Unforeseen issues require proactive strategies. Click a crisis card to reveal the emergency protocol and resolution.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {scenarios.map((scenario, index) => (
            <motion.div 
              key={scenario.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setActiveScenario(activeScenario === scenario.id ? null : scenario.id)}
              className={`glass-panel p-6 cursor-pointer transition-all duration-300 hover-target ${
                activeScenario === scenario.id ? `ring-2 ring-offset-2 ring-offset-[#0a0a0f] ring-${scenario.color.split('-')[1]}-500/50` : 'hover:-translate-y-1'
              }`}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`p-3 rounded-xl ${scenario.bg} ${scenario.color} ${scenario.border} border`}>
                  {scenario.icon}
                </div>
                <div>
                  <h3 className={`text-xl font-bold font-display ${scenario.color}`}>{scenario.title}</h3>
                  <p className="text-gray-300 text-sm mt-1">{scenario.issue}</p>
                </div>
              </div>

              <AnimatePresence>
                {activeScenario === scenario.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 mt-4 border-t border-white/10">
                      <div className="flex items-center gap-2 text-green-400 mb-2">
                        <CheckCircle2 className="w-4 h-4" />
                        <span className="font-bold text-sm uppercase tracking-wider">Protocol Activated</span>
                      </div>
                      <p className="text-sm text-gray-400 leading-relaxed">
                        {scenario.solution}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Crisis;
