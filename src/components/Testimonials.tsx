import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah Jenkins",
    country: "United Kingdom",
    text: "An absolutely perfect day out! Our guide was incredible, the air-conditioned car was a blessing, and Galle Fort is stunning. Skip the group tours and book this private option - it's worth every penny.",
    rating: 5,
    date: "March 2024"
  },
  {
    name: "Michael Chen",
    country: "Australia",
    text: "From pickup in Colombo to drop-off, everything was seamless. We loved stopping for photos of the stilt fishermen and spending hours exploring the historic streets of Galle. Highly recommended operator.",
    rating: 5,
    date: "February 2024"
  },
  {
    name: "Elena Rodriguez",
    country: "Spain",
    text: "The turtle hatchery was a highlight for our family! Having a flexible schedule meant we could spend more time where we wanted. The driver navigated the traffic perfectly and gave great lunch recommendations.",
    rating: 5,
    date: "January 2024"
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-32 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-ocean-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mb-4"
          >
            <div className="flex gap-1 text-gold-400">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-current" />)}
            </div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-serif font-bold mb-6"
          >
            Trusted by Travelers Worldwide
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-white/10" />
              <div className="flex gap-1 text-gold-400 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-slate-300 mb-8 italic leading-relaxed text-sm lg:text-base">
                "{testimonial.text}"
              </p>
              <div className="border-t border-white/10 pt-4 mt-auto">
                <div className="font-bold text-white">{testimonial.name}</div>
                <div className="text-slate-400 text-sm flex justify-between items-center mt-1">
                  <span>{testimonial.country}</span>
                  <span className="text-xs">{testimonial.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
