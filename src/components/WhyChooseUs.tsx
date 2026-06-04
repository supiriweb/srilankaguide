import { motion } from 'motion/react';
import { ShieldCheck, Users, Clock, ThumbsUp, Map, CarFront } from 'lucide-react';

const reasons = [
  {
    icon: <Users className="w-8 h-8" />,
    title: "100% Private Tours",
    description: "Enjoy an exclusive experience tailored just for you and your group, with no strangers."
  },
  {
    icon: <Map className="w-8 h-8" />,
    title: "Experienced Guides",
    description: "Our knowledgeable local guides bring the history and culture of Sri Lanka to life."
  },
  {
    icon: <CarFront className="w-8 h-8" />,
    title: "Comfortable Transport",
    description: "Travel safely in modern, air-conditioned vehicles with professional drivers."
  },
  {
    icon: <Clock className="w-8 h-8" />,
    title: "Flexible Scheduling",
    description: "Choose your own pickup time and enjoy a relaxed pace throughout the day."
  },
  {
    icon: <ShieldCheck className="w-8 h-8" />,
    title: "Trusted Operator",
    description: "A registered and highly-rated local tour operation ensuring a safe journey."
  },
  {
    icon: <ThumbsUp className="w-8 h-8" />,
    title: "No Hidden Costs",
    description: "Transparent pricing with clear inclusions so you know exactly what to expect."
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-32 bg-ocean-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mb-6"
          >
            Why Travel With Us
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            We are dedicated to providing a premium, hassle-free experience perfectly crafted for international travelers.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center hover:shadow-md transition-shadow"
            >
              <div className="text-gold-500 mb-6 bg-gold-50 p-4 rounded-full">
                {reason.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{reason.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
