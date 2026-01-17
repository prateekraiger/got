import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { TextReveal } from '../ui/TextReveal';

export const CinematicPrelude: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  // Track if we have already auto-triggered to avoid loops
  const [hasTriggered, setHasTriggered] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { accentColor } = useTheme();

  // Trigger when 60% of the element is in view
  const isInView = useInView(containerRef, { amount: 0.6 });

  // Auto-trigger logic (Scroll Depth Trigger)
  useEffect(() => {
    if (isInView && !hasTriggered && !isActive) {
      setHasTriggered(true);
      handleEnter();
    }
  }, [isInView, hasTriggered, isActive]);

  // Handle scroll locking when active
  useEffect(() => {
    const html = document.documentElement;
    if (isActive) {
      html.classList.add('lenis-stopped');
      if (window.lenis) window.lenis.stop();
    } else {
      html.classList.remove('lenis-stopped');
      if (window.lenis) window.lenis.start();
    }
    
    return () => {
      html.classList.remove('lenis-stopped');
      if (window.lenis) window.lenis.start();
    };
  }, [isActive]);

  // Video progress loop
  useEffect(() => {
    let interval: number;
    if (isPlaying && isActive) {
      interval = window.setInterval(() => {
        if (videoRef.current) {
          const p = (videoRef.current.currentTime / videoRef.current.duration) * 100;
          setProgress(p);
          if (p >= 100) {
            // Scene finished
            handleExit();
          }
        }
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, isActive]);

  const handleEnter = () => {
    setIsActive(true);
    // Slight delay to allow transition before playing
    setTimeout(() => {
      if (videoRef.current) {
        // Ensure muted if auto-triggered to respect autoplay policies
        videoRef.current.muted = true; 
        setIsMuted(true);
        videoRef.current.play().catch(e => console.error("Auto-play failed", e));
        setIsPlaying(true);
      }
    }, 800);
  };

  const handleExit = () => {
    setIsActive(false);
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <>
      {/* Trigger Section / Placeholder in Flow */}
      <section ref={containerRef} className="relative flex h-[60vh] w-full items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 opacity-40">
           <img 
             src="https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?q=80&w=2574&auto=format&fit=crop" 
             className="h-full w-full object-cover grayscale" 
             alt="Dark Forest" 
           />
           <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black" />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-6 text-center">
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-white/50">
            Immersion Mode
          </p>
          <h2 className="max-w-2xl font-serif text-3xl text-white md:text-5xl">
            <TextReveal>Witness The Long Night</TextReveal>
          </h2>
          {/* Manual override button if scroll trigger missed or user wants to re-watch */}
          <motion.button
            onClick={() => handleEnter()}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative mt-8 overflow-hidden border border-white/20 bg-white/5 px-8 py-4 backdrop-blur-sm transition-colors hover:bg-white/10"
          >
            <span className="relative z-10 flex items-center gap-3 font-sans text-xs font-bold uppercase tracking-widest text-white">
              <span>Replay Scene</span>
              <span className="text-sm">↺</span>
            </span>
          </motion.button>
        </div>
      </section>

      {/* Full Screen Cinematic Overlay */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1.5, ease: "easeInOut" } }}
            className="fixed inset-0 z-[100] flex flex-col bg-black"
          >
            {/* Main Video Layer */}
            <div className="relative flex-1 overflow-hidden">
              <video
                ref={videoRef}
                className="h-full w-full object-cover"
                playsInline
                muted={isMuted}
                loop={false}
                onLoadedData={() => setLoaded(true)}
                // Cinematic foggy forest / dark atmosphere video
                src="https://videos.pexels.com/video-files/3692623/3692623-uhd_3840_2160_25fps.mp4" 
              />
              
              {/* Grain Overlay for Consistency */}
              <div className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-[0.08]">
                <svg className="h-full w-full">
                  <filter id="noiseFilterCinematic">
                    <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
                  </filter>
                  <rect width="100%" height="100%" filter="url(#noiseFilterCinematic)" />
                </svg>
              </div>

              {/* Gradient Vignette - Heavy Cinematic */}
              <div className="pointer-events-none absolute inset-0 bg-radial-gradient from-transparent via-black/20 to-black/90" />

              {/* Loader */}
              {!loaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-black">
                   <div className="h-[1px] w-24 overflow-hidden bg-white/20">
                     <motion.div 
                       animate={{ x: ['-100%', '100%'] }}
                       transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                       className="h-full w-full bg-white"
                     />
                   </div>
                </div>
              )}
            </div>

            {/* Cinematic Controls UI */}
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-0 left-0 w-full p-8 md:p-12 bg-gradient-to-t from-black via-black/80 to-transparent"
            >
              <div className="flex flex-col gap-6">
                
                {/* Title */}
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="font-serif text-2xl text-white opacity-90 md:text-4xl">The Gathering Storm</h3>
                    <p className="mt-1 font-sans text-[10px] uppercase tracking-widest text-white/50">
                      Chapter I: Origins
                    </p>
                  </div>

                  {/* Desktop Volume/Close Controls */}
                  <div className="hidden items-center gap-6 md:flex">
                     <button 
                       onClick={toggleMute}
                       className="text-2xl text-white/70 transition-colors hover:text-white"
                     >
                       {isMuted ? '🔇' : '🔊'}
                     </button>
                     <button 
                       onClick={handleExit}
                       className="group flex items-center gap-2 text-xs uppercase tracking-widest text-white/50 hover:text-white"
                     >
                       <span>Skip Scene</span>
                       <span className="text-lg">✖️</span>
                     </button>
                  </div>
                </div>

                {/* Progress Bar & Play Controls */}
                <div className="flex items-center gap-4">
                  <button 
                    onClick={togglePlay}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xl backdrop-blur-md transition-all hover:bg-white/20 hover:scale-105"
                  >
                    {isPlaying ? '⏸️' : '▶️'}
                  </button>
                  
                  <div className="relative h-[2px] flex-1 overflow-hidden bg-white/10">
                    <motion.div 
                      className="absolute inset-y-0 left-0 bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]"
                      style={{ 
                        width: `${progress}%`,
                        backgroundColor: accentColor 
                      }}
                    />
                  </div>
                </div>

                {/* Mobile Close Button (Bottom Right) */}
                <div className="flex justify-center md:hidden">
                    <button 
                       onClick={handleExit}
                       className="text-xs uppercase tracking-widest text-white/40"
                    >
                       Close
                    </button>
                </div>
              </div>
            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};