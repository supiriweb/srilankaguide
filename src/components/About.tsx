import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/imgs/gallebeach.jpg"
                alt="Galle Lighthouse"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border-4 border-white/20 rounded-2xl mix-blend-overlay"></div>
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-ocean-50 rounded-full -z-10 blur-3xl"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-gold-400/20 rounded-full -z-10 blur-2xl"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ocean-50 text-ocean-700 text-sm font-semibold tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-ocean-500"></span>
              About The Tour
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-slate-900 leading-tight">
              Experience the Magic of the <span className="text-ocean-600">Southern Coast</span>
            </h2>

            <p className="text-lg text-slate-600 leading-relaxed pt-4 relative">
              <span className="text-5xl font-serif text-ocean-200 absolute -top-2 -left-2 z-0 opacity-50">"</span>
              <span className="relative z-10">
                Join us for an exclusive, private day tour that takes you from the bustling streets of Colombo to the historic fortifications of Galle. This carefully curated journey highlights the very best of Sri Lanka's famous coastal attractions.
              </span>
            </p>

            <p className="text-slate-600 leading-relaxed">
              Step back in time as you wander the cobblestone streets of the UNESCO World Heritage Galle Fort, marvel at the iconic stilt fishermen of Koggala, and interact with adorable sea turtles at a local hatchery. With comfortable transportation and an experienced guide, your day will be seamless, educational, and absolutely unforgettable.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-8 border-t border-slate-100">
              <div>
                <div className="text-3xl font-bold text-ocean-600 mb-1">12+</div>
                <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">Hours of Exploration</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-ocean-600 mb-1">100%</div>
                <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">Private & Personalized</div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
