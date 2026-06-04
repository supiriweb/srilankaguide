import { motion } from 'motion/react';
import { CheckCircle2, XCircle } from 'lucide-react';

const included = [
  "Hotel Pickup & Drop-off in Colombo",
  "Private Air-Conditioned Vehicle",
  "English Speaking Driver Guide",
  "Expressway Tolls & Parking Fees",
  "Bottled Water for the Journey",
  "All Local Government Taxes"
];

const excluded = [
  "Entrance Fees to Sites (Turtle Hatchery, etc.)",
  "Lunch and Meals",
  "Gratuities/Tips for Guide",
  "Personal Expenses"
];

export default function Included() {
  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Included Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-50 border border-slate-100 rounded-3xl p-8 lg:p-10"
          >
            <h3 className="text-2xl font-serif font-bold text-slate-900 mb-8 flex items-center gap-3">
              <span className="bg-tropical-100 text-tropical-600 p-2 rounded-lg">
                <CheckCircle2 className="w-6 h-6" />
              </span>
              What's Included
            </h3>
            <ul className="space-y-4">
              {included.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-tropical-500 shrink-0 mt-0.5" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Excluded Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white border border-slate-200 rounded-3xl p-8 lg:p-10"
          >
            <h3 className="text-2xl font-serif font-bold text-slate-900 mb-8 flex items-center gap-3">
              <span className="bg-red-50 text-red-500 p-2 rounded-lg">
                <XCircle className="w-6 h-6" />
              </span>
              Not Included
            </h3>
            <ul className="space-y-4">
              {excluded.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <span className="text-slate-600">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
