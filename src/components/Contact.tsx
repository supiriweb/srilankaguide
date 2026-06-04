import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Send, Calendar, Users, Phone, User, Mail } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    date: '',
    guests: '2',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate formatting WhatsApp message
    const text = `Hello SriLankan Guide! I'm interested in the Galle Day Tour.%0A%0A*Name:* ${formData.name}%0A*Date:* ${formData.date}%0A*Guests:* ${formData.guests}%0A*Message:* ${formData.message}`;
    window.open(`https://wa.me/94767783172?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 lg:py-32 bg-white relative">
      <div className="absolute top-0 left-0 w-full h-1/2 bg-slate-50 z-0"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col lg:flex-row">

          {/* Direct Contact Info */}
          <div className="w-full lg:w-5/12 bg-ocean-900 text-white p-10 lg:p-14 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-ocean-800 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>

            <div className="relative z-10">
              <h2 className="text-3xl font-serif font-bold mb-4">Ready to Explore?</h2>
              <p className="text-ocean-100 mb-10 leading-relaxed">
                Book your private Galle Day Tour today. Send us a message via WhatsApp for the fastest response, or fill out the form.
              </p>

              <div className="space-y-6">
                <a
                  href="https://wa.me/94767783172"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-3 bg-tropical-500 hover:bg-tropical-600 text-white py-4 px-6 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-[0_10px_20px_-10px_rgba(34,197,94,0.5)] active:scale-95"
                >
                  <MessageCircle className="w-6 h-6 fill-current" />
                  Chat on WhatsApp
                </a>

                <div className="flex items-center gap-4 text-ocean-100 p-4 rounded-xl bg-white/5 border border-white/10">
                  <Phone className="w-6 h-6 text-gold-400 shrink-0" />
                  <div>
                    <div className="text-sm font-medium uppercase tracking-wider text-ocean-200">Call Us Anytime</div>
                    <div className="font-semibold text-lg">+94 76 778 3172</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-ocean-100 p-4 rounded-xl bg-white/5 border border-white/10">
                  <Mail className="w-6 h-6 text-gold-400 shrink-0" />
                  <div>
                    <div className="text-sm font-medium uppercase tracking-wider text-ocean-200">Email Us</div>
                    <div className="font-semibold text-lg">hello@srilankanguide.com</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="w-full lg:w-7/12 p-10 lg:p-14">
            <h3 className="text-2xl font-bold text-slate-900 mb-8">Send an Inquiry</h3>
            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <User className="h-5 w-5" />
                    </div>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 bg-slate-50 focus:bg-white transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Mail className="h-5 w-5" />
                    </div>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 bg-slate-50 focus:bg-white transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="whatsapp" className="block text-sm font-semibold text-slate-700 mb-2">WhatsApp Number</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <input
                      type="tel"
                      id="whatsapp"
                      name="whatsapp"
                      required
                      value={formData.whatsapp}
                      onChange={handleChange}
                      className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 bg-slate-50 focus:bg-white transition-colors"
                      placeholder="+1 234 567 890"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="date" className="block text-sm font-semibold text-slate-700 mb-2">Travel Date</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleChange}
                      className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 bg-slate-50 focus:bg-white transition-colors text-slate-700"
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="guests" className="block text-sm font-semibold text-slate-700 mb-2">Number of Guests</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Users className="h-5 w-5" />
                    </div>
                    <select
                      id="guests"
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 bg-slate-50 focus:bg-white transition-colors appearance-none"
                    >
                      <option value="1">1 Person</option>
                      <option value="2">2 People</option>
                      <option value="3">3 People</option>
                      <option value="4">4 People</option>
                      <option value="5">5 People</option>
                      <option value="6+">6+ People (Group)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">Additional Requests</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="block w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 bg-slate-50 focus:bg-white transition-colors resize-none"
                  placeholder="Tell us about any special requirements or hotel location..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-ocean-600 hover:bg-ocean-700 text-white font-bold py-4 px-8 rounded-xl transition-colors shadow-md hover:shadow-lg"
              >
                <Send className="w-5 h-5" />
                Submit Inquiry
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
