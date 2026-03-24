import { motion, type Variants } from 'framer-motion';
import { Briefcase, Users, Music, Trophy, Landmark } from 'lucide-react';
import { useState } from 'react';

const types = [
  {
    id: 'corporate',
    title: 'Corporate Events',
    icon: <Briefcase className="w-8 h-8" />,
    desc: 'Focus on business objectives like networking and training. Includes product launches, seminars, and board meetings.',
    color: 'from-[#00f3ff] to-[#0088ff]'
  },
  {
    id: 'social',
    title: 'Social & Private',
    icon: <Users className="w-8 h-8" />,
    desc: 'Prioritize personalized experiences such as weddings and birthday parties with close vendor coordination.',
    color: 'from-[#bc13fe] to-[#8a2be2]'
  },
  {
    id: 'cultural',
    title: 'Cultural & Entertainment',
    icon: <Music className="w-8 h-8" />,
    desc: 'Handle large-scale logistics and fan engagement. Key examples include music festivals and theatre shows.',
    color: 'from-[#ff00a0] to-[#ff5a00]'
  },
  {
    id: 'sports',
    title: 'Sports Events',
    icon: <Trophy className="w-8 h-8" />,
    desc: 'Fan engagement and competition focused. Large scale operations from local tournaments to the Olympics.',
    color: 'from-[#00ff87] to-[#60efff]'
  },
  {
    id: 'government',
    title: 'Govt & Non-Profit',
    icon: <Landmark className="w-8 h-8" />,
    desc: 'Emphasize mission-driven execution. Includes political rallies, NGO fundraising, and policy-driven seminars.',
    color: 'from-[#ffdd00] to-[#fbb034]'
  }
];

const Types = () => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 50 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        type: "spring", 
        stiffness: 100 
      } as any 
    }
  };

  return (
    <section id="types" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Diverse Scopes of <span className="text-gradient">Event Management</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            From intimate gatherings to global phenomena, event management spans diverse categories tailored to specific goals and audiences.
          </p>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
        >
          {types.map((type) => (
            <motion.div
              key={type.id}
              variants={item}
              onMouseEnter={() => setHoveredCard(type.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`relative glass-panel p-6 rounded-2xl cursor-pointer hover-target transition-all duration-500 overflow-hidden ${
                hoveredCard === type.id ? 'scale-[1.05] z-10 shadow-[0_0_30px_rgba(0,243,255,0.2)]' : 'scale-100'
              }`}
            >
              {/* Animated Glow Background on Hover */}
              <div 
                className={`absolute inset-0 bg-gradient-to-br ${type.color} opacity-0 transition-opacity duration-500 ${
                  hoveredCard === type.id ? 'opacity-10' : ''
                }`}
              />
              
              <div className="relative z-10">
                <motion.div 
                  className={`inline-block p-3 rounded-xl mb-4 bg-gradient-to-br ${type.color} bg-opacity-20`}
                  animate={{ 
                    rotate: hoveredCard === type.id ? [0, 5, -5, 0] : 0,
                    scale: hoveredCard === type.id ? 1.1 : 1 
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="text-white drop-shadow-lg">
                    {type.icon}
                  </div>
                </motion.div>
                
                <h3 className="text-xl font-bold mb-3 font-display">{type.title}</h3>
                
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ 
                    height: hoveredCard === type.id ? 'auto' : 0,
                    opacity: hoveredCard === type.id ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="text-sm text-gray-400 leading-relaxed mt-2 pt-2 border-t border-white/10">
                    {type.desc}
                  </p>
                </motion.div>
                
                {/* Visual Indicator when collapsed */}
                <motion.div
                  animate={{ 
                    opacity: hoveredCard === type.id ? 0 : 1
                  }}
                  className="mt-4 flex gap-1"
                >
                  <div className="w-1 h-1 rounded-full bg-white/30"></div>
                  <div className="w-1 h-1 rounded-full bg-white/30"></div>
                  <div className="w-1 h-1 rounded-full bg-white/30"></div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Types;
