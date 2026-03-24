import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, DollarSign, Puzzle, Megaphone, Truck, BarChart } from 'lucide-react';

const aspects = [
  { title: "Venue Selection", desc: "Finding the perfect location based on event type, audience size, and logistical requirements.", icon: <MapPin /> },
  { title: "Budget Management", desc: "Controlling costs, negotiating with vendors, and ensuring maximum ROI for the client.", icon: <DollarSign /> },
  { title: "Vendor Coordination", desc: "Managing suppliers for catering, decor, and equipment to ensure seamless integration.", icon: <Puzzle /> },
  { title: "Promotion & Marketing", desc: "Increasing audience reach through targeted social media campaigns and strategic partnerships.", icon: <Megaphone /> },
  { title: "Logistics & Tech Setup", desc: "Handling transport arrangements and ensuring flawless lights, sound, and AV execution.", icon: <Truck /> },
  { title: "Post-Event Evaluation", desc: "Measuring success via KPIs, gathering feedback, and analyzing data for future improvements.", icon: <BarChart /> },
];

const Aspects = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="aspects" className="py-24 relative" ref={containerRef}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Key <span className="text-gradient">Aspects</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Core elements that ensure smooth operations across all events. A structured timeline guarantees flawless execution.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto hidden md:block">
          {/* Animated Connecting Line */}
          <div className="absolute left-[50%] top-0 bottom-0 w-1 bg-white/5 -translate-x-1/2 rounded-full overflow-hidden">
            <motion.div 
              className="w-full bg-gradient-to-b from-neon-blue to-neon-purple origin-top"
              style={{ scaleY: pathLength }}
            />
          </div>

          <div className="space-y-12">
            {aspects.map((aspect, index) => (
              <div key={index} className="relative flex items-center justify-between">
                {/* Left side content (even indices) */}
                <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-12' : 'opacity-0'}`}>
                  {index % 2 === 0 && (
                    <motion.div
                      initial={{ opacity: 0, x: -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      className="glass-panel p-6 hover-target hover:shadow-[0_0_20px_rgba(0,243,255,0.1)] transition-all"
                    >
                      <h3 className="text-xl font-bold text-white mb-2 font-display">{aspect.title}</h3>
                      <p className="text-gray-400 text-sm">{aspect.desc}</p>
                    </motion.div>
                  )}
                </div>

                {/* Center Node */}
                <motion.div 
                  className="absolute left-[50%] -translate-x-1/2 w-12 h-12 rounded-full glass-panel flex items-center justify-center border-neon-blue z-10 bg-[#0a0a0f]"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  whileHover={{ scale: 1.2, boxShadow: '0 0 20px #00f3ff' }}
                >
                  <div className="text-neon-blue w-5 h-5">
                    {aspect.icon}
                  </div>
                </motion.div>

                {/* Right side content (odd indices) */}
                <div className={`w-5/12 ${index % 2 !== 0 ? 'pl-12' : 'opacity-0'}`}>
                  {index % 2 !== 0 && (
                    <motion.div
                      initial={{ opacity: 0, x: 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      className="glass-panel p-6 hover-target hover:shadow-[0_0_20px_rgba(188,19,254,0.1)] transition-all"
                    >
                      <h3 className="text-xl font-bold text-white mb-2 font-display">{aspect.title}</h3>
                      <p className="text-gray-400 text-sm">{aspect.desc}</p>
                    </motion.div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile View */}
        <div className="md:hidden space-y-6">
          {aspects.map((aspect, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-6 flex gap-4 items-start"
            >
              <div className="p-3 bg-white/5 rounded-lg text-neon-blue shrink-0">
                {aspect.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">{aspect.title}</h3>
                <p className="text-gray-400 text-sm">{aspect.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Aspects;
