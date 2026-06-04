import { MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          <div className="col-span-1 lg:col-span-1 border-r border-white/5 pr-8">
            <div className="flex items-center gap-2 mb-6">
              <MapPin className="h-6 w-6 text-ocean-500" />
              <span className="font-serif text-xl font-bold tracking-wider text-white">
                SriLankan Guide
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Premium private day tours and curated experiences for international travelers visiting Sri Lanka.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-ocean-600 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-ocean-600 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>

            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wider uppercase text-sm">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#about" className="hover:text-ocean-400 transition-colors">About the Tour</a></li>
              <li><a href="#highlights" className="hover:text-ocean-400 transition-colors">Highlights</a></li>
              <li><a href="#itinerary" className="hover:text-ocean-400 transition-colors">Itinerary</a></li>
              <li><a href="#faq" className="hover:text-ocean-400 transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wider uppercase text-sm">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-ocean-400 transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-ocean-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-ocean-400 transition-colors">Cancellation Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wider uppercase text-sm">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li>Colombo, Sri Lanka</li>
              <li>+94 76 778 3172</li>
              <li>hello@srilankanguide.com</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; {currentYear} SriLankan Guide. All rights reserved.</p>
          <p className="mt-2 md:mt-0">srilankanguide.com</p>
        </div>
      </div>
    </footer>
  );
}
