import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, Globe2, Zap } from 'lucide-react';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Graphic Elements */}
      <motion.div 
        className="absolute w-[600px] h-[600px] bg-neon-blue/20 rounded-full blur-[120px] top-[-10%] left-[-10%]"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div 
        className="absolute w-[500px] h-[500px] bg-neon-purple/20 rounded-full blur-[100px] bottom-[-10%] right-[-10%]"
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.6, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
      />

      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          style={{ y: y2, opacity }}
          className="flex flex-col items-start text-left"
        >
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-block mb-4 px-4 py-1 rounded-full border border-neon-blue/30 bg-neon-blue/10 text-neon-blue text-sm font-semibold tracking-wider uppercase"
          >
            The Future of Experiences
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl font-display font-black leading-tight mb-6"
          >
            Event Management <br/>
            <span className="text-gradient drop-shadow-[0_0_15px_rgba(0,243,255,0.5)]">2026</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-xl font-light leading-relaxed"
          >
            Planning, Execution, Trends & Crisis Handling reinvented. Discover how AI, hybrid models, and hyper-personalization are shaping the global events industry.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <a href="#types" className="group relative px-8 py-4 bg-transparent text-white font-bold rounded-full overflow-hidden hover-target border border-neon-blue/50">
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-neon-blue to-neon-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <span className="absolute inset-0 w-full h-full border border-transparent rounded-full drop-shadow-[0_0_10px_#00f3ff]"></span>
              <span className="relative z-10 flex items-center gap-2">
                Explore Now
                <Zap className="w-4 h-4" />
              </span>
            </a>
          </motion.div>
        </motion.div>

        <motion.div 
          style={{ y: y1 }}
          className="relative hidden lg:block h-[600px]"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          {/* Holographic UI Simulation */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px]">
            <motion.div 
              className="absolute inset-0 border border-neon-blue rounded-full opacity-20"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              style={{ boxShadow: 'inset 0 0 20px #00f3ff, 0 0 20px #00f3ff' }}
            />
            <motion.div 
              className="absolute inset-[40px] border border-neon-purple rounded-full opacity-30 border-dashed"
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            />
            
            {/* Floating UI Cards */}
            <motion.div 
              className="absolute -top-10 -right-10 glass-panel p-4 w-48 hover-target"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-neon-blue/20 rounded-lg">
                  <Calendar className="text-neon-blue w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-400">Next Event</div>
                  <div className="text-sm font-bold">Tech Summit '26</div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="absolute -bottom-10 -left-10 glass-panel p-4 w-48 hover-target"
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-neon-purple/20 rounded-lg">
                  <Globe2 className="text-neon-purple w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-400">Global Reach</div>
                  <div className="text-sm font-bold text-neon-purple">Hybrid Mode</div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
