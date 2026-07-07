'use client'

import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="relative z-10 py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left: Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-brand-dark relative overflow-hidden">
              {/* Stacked tees visual */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="w-40 h-52 bg-brand-mid absolute -left-8 -top-4 transform -rotate-6 shadow-xl" />
                  <div className="w-40 h-52 bg-white absolute left-4 top-2 transform rotate-3 shadow-xl" />
                  <div className="w-40 h-52 bg-brand-dark relative shadow-2xl z-10">
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-5xl font-bold tracking-tighter opacity-10">L</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Overlay stats */}
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-brand-black/90 to-transparent">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { number: '280', label: 'GSM' },
                    { number: '100%', label: 'Cotton' },
                    { number: 'Casablanca', label: 'Made in' },
                  ].map((stat, i) => (
                    <div key={i} className="text-center">
                      <p className="text-xl font-bold text-brand-accent">{stat.number}</p>
                      <p className="text-xs text-brand-light/50 mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <span className="text-xs font-mono tracking-[0.3em] uppercase text-brand-accent/80">
              Our Story
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.04em] leading-tight">
              BORN IN<br />
              <span className="text-gradient">CASABLANCA</span>
            </h2>
            <div className="space-y-5 text-brand-light/60 leading-relaxed">
              <p>
                LMAJHOL started with a simple idea: the perfect oversized tee. 
                No logos, no graphics, no compromises. Just pure quality fabric 
                cut into the ideal silhouette.
              </p>
              <p>
                Every piece is crafted from premium 280gsm heavyweight cotton, 
                sourced and sewn right here in Morocco. The fit is carefully 
                engineered to drape perfectly, whether you go with black or white.
              </p>
              <p>
                We keep it minimal because we believe the product speaks for itself. 
                Two colors. Clean cuts. Built to last.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-6 pt-4">
              {[
                { icon: '⬛', title: 'Oversized Fit', desc: 'Relaxed drop-shoulder silhouette' },
                { icon: '⬜', title: 'Heavyweight', desc: '280gsm premium cotton' },
                { icon: '🇲🇦', title: 'Made in Morocco', desc: 'Locally sourced & sewn' },
                { icon: '♻️', title: 'Built to Last', desc: 'Reinforced stitching throughout' },
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="space-y-2"
                >
                  <span className="text-2xl">{feature.icon}</span>
                  <h4 className="font-semibold text-sm">{feature.title}</h4>
                  <p className="text-xs text-brand-light/40">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
