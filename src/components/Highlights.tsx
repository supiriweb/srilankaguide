import { motion } from 'motion/react';
import { Castle, Anchor, Building2, Turtle, Fish, Waves, Mountain, Landmark } from 'lucide-react';

const highlights = [
  {
    icon: <Landmark className="w-6 h-6" />,
    title: "Galle Fort",
    description: "Explore the UNESCO World Heritage Site with its rich colonial history."
  },
  {
    icon: <Castle className="w-6 h-6" />,
    title: "Galle Lighthouse",
    description: "Visit Sri Lanka's oldest light station, offering picturesque ocean views."
  },
  {
    icon: <Building2 className="w-6 h-6" />,
    title: "Colonial Architecture",
    description: "Admire beautifully preserved Dutch and British colonial buildings."
  },
  {
    icon: <Turtle className="w-6 h-6" />,
    title: "Sea Turtle Hatchery",
    description: "Support conservation efforts and see baby turtles up close."
  },
  {
    icon: <Fish className="w-6 h-6" />,
    title: "Stilt Fishermen",
    description: "Witness the iconic local tradition of fishing on wooden stilts."
  },
  {
    icon: <Waves className="w-6 h-6" />,
    title: "Southern Coastline",
    description: "Drive along some of the most pristine and beautiful beaches."
  },
  {
    icon: <Mountain className="w-6 h-6" />,
    title: "Scenic Ocean Views",
    description: "Enjoy breathtaking panoramas of the Indian Ocean throughout the day."
  },
  {
    icon: <Anchor className="w-6 h-6" />,
    title: "Culture & History",
    description: "Immerse yourself in the unique blend of European and South Asian cultures."
  }
];

export default function Highlights() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="highlights" className="py-20 lg:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mb-6"
          >
            Tour Highlights
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            Experience the vibrant culture, stunning landscapes, and rich history that make the southern coast a must-visit destination.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {highlights.map((highlight, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-slate-100 group"
            >
              <div className="w-14 h-14 rounded-xl bg-ocean-50 text-ocean-600 flex items-center justify-center mb-6 group-hover:bg-ocean-600 group-hover:text-white transition-colors duration-300">
                {highlight.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{highlight.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                {highlight.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
