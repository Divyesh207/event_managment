import { motion } from 'framer-motion';
import { Mail, Github, Twitter, Linkedin, MessageSquare } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full py-16 px-6 glass-panel rounded-none border-x-0 border-b-0 mt-20">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <h2 className="text-3xl font-display font-black mb-6">
            EV<span className="text-neon-blue">MGT</span>
            <span className="text-neon-purple ml-1 text-sm font-normal">2026</span>
          </h2>
          <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
            Leading the transformation of event experiences through AI, hybrid connectivity, and sustainable planning for a global audience.
          </p>
          <div className="flex gap-4">
            {[Github, Twitter, Linkedin, MessageSquare].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ y: -5, color: '#00f3ff' }}
                className="p-3 bg-white/5 rounded-xl text-gray-400 transition-colors hover:shadow-[0_0_15px_rgba(0,243,255,0.3)]"
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>
        </div>

        <div>
           <h4 className="text-white font-bold mb-6 font-display">Resources</h4>
           <ul className="space-y-4">
             {['Case Studies', 'Methodology', 'Future Roadmap', 'Industry Reports'].map((item) => (
               <li key={item}>
                 <a href="#" className="text-gray-400 hover:text-neon-blue transition-colors text-sm">{item}</a>
               </li>
             ))}
           </ul>
        </div>

        <div>
           <h4 className="text-white font-bold mb-6 font-display">Contact Us</h4>
           <ul className="space-y-4">
             <li className="flex items-center gap-3 text-sm text-gray-400">
               <Mail className="w-4 h-4 text-neon-purple" />
               hello@evmgt2026.io
             </li>
             <li className="text-xs text-gray-500 mt-6 pt-6 border-t border-white/5">
                © 2026 Event Management Hub. <br/>All rights reserved.
             </li>
           </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
