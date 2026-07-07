'use client'

import { motion } from 'framer-motion'

export default function Hero({ scrollProgress }: { scrollProgress: number }) {
  const opacity = Math.max(0, 1 - scrollProgress * 3)
  const translateY = scrollProgress * -100

  return (
    <section
      className="relative min-h-screen flex items-center justify-center"
      style={{ opacity, transform: `translateY(${translateY}px)` }}
    >
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-6"
        >
          <span className="text-xs font-mono tracking-[0.3em] uppercase text-brand-accent/80">
            Casablanca, Morocco
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-[-0.05em] leading-[0.9] mb-8"
        >
          <span className="block">OVERSIZED</span>
          <span className="block text-gradient">ESSENTIALS</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-base md:text-lg text-brand-light/60 max-w-md mx-auto mb-12 leading-relaxed"
        >
          Premium heavyweight tees. Black and white. Nothing more, nothing less.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-brand-accent text-brand-black px-8 py-4 text-sm font-bold tracking-[0.15em] uppercase hover:bg-brand-accent-light transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            SHOP COLLECTION
          </button>
          <button
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="border border-brand-light/20 text-brand-light px-8 py-4 text-sm font-bold tracking-[0.15em] uppercase hover:border-brand-accent hover:text-brand-accent transition-all"
          >
            OUR STORY
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-brand-light/30">
            Scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-[1px] h-8 bg-gradient-to-b from-brand-accent/50 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  )
}
