import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "How long is the tour?",
    answer: "The tour typically takes about 10 to 12 hours, depending on traffic conditions and how long you choose to spend at each attraction. It's a full-day experience starting around 8:00 AM."
  },
  {
    question: "Is hotel pickup included?",
    answer: "Yes, free hotel pickup and drop-off are included from any hotel within the Colombo city limits. We'll pick you up right at your lobby."
  },
  {
    question: "Is the tour private?",
    answer: "Absolutely. This is a 100% private tour reserved exclusively for you and your group. You won't be sharing the vehicle with any strangers."
  },
  {
    question: "What should I bring?",
    answer: "We recommend bringing comfortable walking shoes for Galle Fort, sunglasses, a hat, sunscreen, and a camera. If you plan to visit temples along the way, please bring clothes that cover your shoulders and knees."
  },
  {
    question: "How do I book?",
    answer: "The fastest way to book is via WhatsApp using the buttons on this site. You can also fill out the contact form below and our team will get back to you with a confirmation and payment details."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 lg:py-32 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mb-6"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            Everything you need to know before you go.
          </motion.p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(index === openIndex ? null : index)}
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
              >
                <span className="font-bold text-slate-900 pr-4">{faq.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-ocean-600 shrink-0 transition-transform duration-300 ${
                    index === openIndex ? 'rotate-180' : ''
                  }`} 
                />
              </button>
              
              <AnimatePresence>
                {index === openIndex && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-slate-600 outline-none leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
