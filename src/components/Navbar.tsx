import { motion, useScroll, useSpring } from 'framer-motion';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Types', href: '#types' },
    { name: 'Aspects', href: '#aspects' },
    { name: 'Trends', href: '#trends' },
    { name: 'Crisis Admin', href: '#crisis' },
    { name: 'Quiz', href: '#quiz' },
  ];

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-neon-blue to-neon-purple origin-left z-[100]"
        style={{ scaleX }}
      />
      <motion.nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'py-4 backdrop-blur-lg bg-black/40 border-b border-white/10' : 'py-6'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <motion.a 
            href="#home" 
            className="text-2xl font-display font-bold text-white hover-target"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            EV<span className="text-neon-blue">MGT</span>
            <span className="text-neon-purple ml-1 text-sm font-normal">2026</span>
          </motion.a>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-white transition-colors relative group hover-target font-medium text-sm tracking-wide"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.5 }}
                whileHover={{ y: -2 }}
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-neon-blue transition-all duration-300 group-hover:w-full" style={{ boxShadow: '0 0 10px #00f3ff' }}></span>
              </motion.a>
            ))}
          </div>

          <motion.button 
            className="md:hidden text-white hover-target"
            whileTap={{ scale: 0.9 }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </motion.button>
        </div>
      </motion.nav>
    </>
  );
};

export default Navbar;
