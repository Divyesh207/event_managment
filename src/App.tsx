import { useState, useEffect } from 'react';
import ParticleBackground from './components/ParticleBackground';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Types from './components/Types';
import Aspects from './components/Aspects';
import Trends from './components/Trends';
import Crisis from './components/Crisis';
import Quiz from './components/Quiz';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <CustomCursor />
      <ParticleBackground />
      {loading ? (
        <LoadingScreen onComplete={() => setLoading(false)} />
      ) : (
        <main className="relative z-10 w-full flex flex-col items-center">
          <Navbar />
          <div className="w-full max-w-[1400px] overflow-hidden">
             <Hero />
             <Types />
             <Aspects />
             <Trends />
             <Crisis />
             <Quiz />
          </div>
          <Footer />
        </main>
      )}
    </>
  );
}

export default App;
