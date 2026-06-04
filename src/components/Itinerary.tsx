import { motion } from 'motion/react';
import { MapPin, Car, Info, Utensils, Flag, Building, ArrowDown } from 'lucide-react';

const itineraryItems = [
  {
    icon: <Building className="w-5 h-5" />,
    time: "08:00 AM",
    title: "Hotel Pickup from Colombo",
    description: "Your private guide will pick you up from your hotel in Colombo in a comfortable, air-conditioned vehicle."
  },
  {
    icon: <Car className="w-5 h-5" />,
    time: "08:30 AM",
    title: "Scenic Coastal Drive",
    description: "Enjoy a relaxing drive down the picturesque southern expressway and coastal roads."
  },
  {
    icon: <Info className="w-5 h-5" />,
    time: "10:00 AM",
    title: "Visit Kosgoda Turtle Hatchery",
    description: "Discover local conservation efforts and see various species of sea turtles."
  },
  {
    icon: <Info className="w-5 h-5" />,
    time: "11:30 AM",
    title: "See Traditional Stilt Fishermen",
    description: "Stop at Koggala to witness the iconic stilt fishermen and capture incredible photos."
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    time: "01:00 PM",
    title: "Explore Galle Fort",
    description: "Enter the historic UNESCO World Heritage site through the main gate and begin your walking tour."
  },
  {
    icon: <Utensils className="w-5 h-5" />,
    time: "02:30 PM",
    title: "Lunch Break in Galle",
    description: "Enjoy a delicious lunch at a recommended local restaurant within the fort (lunch cost not included)."
  },
  {
    icon: <Flag className="w-5 h-5" />,
    time: "04:00 PM",
    title: "Lighthouse & Ramparts Walk",
    description: "Walk along the fortified walls to the famous Galle Lighthouse as the late afternoon sun sets in."
  },
  {
    icon: <Car className="w-5 h-5" />,
    time: "05:30 PM",
    title: "Return Journey",
    description: "Relax on your drive back to Colombo, arriving safely at your hotel."
  }
];

export default function Itinerary() {
  return (
    <section id="itinerary" className="py-20 lg:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mb-6"
          >
            Tour Itinerary
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            A carefully planned day to ensure you see the best of the southern coast without feeling rushed.
          </motion.p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[27px] sm:left-1/2 sm:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-slate-200"></div>

          <div className="space-y-12">
            {itineraryItems.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex sm:justify-between items-start ${isEven ? 'sm:flex-row-reverse' : ''}`}
                >
                  {/* Center Dot */}
                  <div className="absolute left-0 sm:left-1/2 sm:-translate-x-1/2 flex items-center justify-center w-14 h-14 rounded-full bg-white border-4 border-ocean-100 shadow-sm z-10 text-ocean-600">
                    {item.icon}
                  </div>

                  {/* Spacer for alternating layout on desktop */}
                  <div className="hidden sm:block w-[45%]"></div>

                  {/* Content Card */}
                  <div className="w-full pl-20 sm:pl-0 sm:w-[45%]">
                    <div className={`bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm relative ${isEven ? 'sm:text-right' : 'sm:text-left'}`}>
                      {/* Arrow indicator */}
                      <div className={`hidden sm:block absolute top-6 w-4 h-4 bg-slate-50 border-t border-r border-slate-100 transform ${isEven ? '-left-2 rotate-[-135deg]' : '-right-2 rotate-45'}`}></div>
                      
                      <div className="flex items-center gap-2 mb-2 text-ocean-600 font-semibold text-sm">
                        <span className="bg-ocean-100 px-2 py-1 rounded text-ocean-700">{item.time}</span>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center text-slate-400"
        >
          <ArrowDown className="w-8 h-8 animate-bounce" />
        </motion.div>

      </div>
    </section>
  );
}
