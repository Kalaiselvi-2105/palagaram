import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Instagram, Facebook, Youtube } from "lucide-react";

export function Footer() {
  const links = {
    "Explore": ["About Us", "Our Menu", "Specials", "Gallery", "Reviews"],
    "Visit": ["Directions", "Parking", "Reservations", "Takeaway", "Catering"],
    "Connect": ["Instagram", "Facebook", "YouTube", "Google Maps", "Contact"],
  };

  return (
    <footer className="bg-[#2D1A10] text-[#EADBC8]">
      <div className="h-px bg-gradient-to-r from-transparent via-[#C89B5A]/50 to-transparent" />

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[1px] w-6 bg-[#C89B5A]" />
                <span className="text-[#C89B5A] uppercase tracking-[0.3em] text-xs font-semibold">Est. 1985</span>
              </div>
              <h2 className="font-serif text-4xl font-bold text-[#FAF8F5] mb-4 tracking-wide">
                PALAGARAM
              </h2>
              <p className="text-[#EADBC8]/60 leading-relaxed mb-6 max-w-xs">
                Authentic South Indian vegetarian cuisine, served with tradition and pride in the heart of Chidambaram.
              </p>

              {/* Social icons */}
              <div className="flex gap-4">
                {[
                  { icon: Instagram, label: "Instagram" },
                  { icon: Facebook, label: "Facebook" },
                  { icon: Youtube, label: "YouTube" },
                ].map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    data-testid={`link-social-${label.toLowerCase()}`}
                    className="w-9 h-9 rounded-full border border-[#EADBC8]/20 flex items-center justify-center text-[#EADBC8]/60 hover:border-[#C89B5A] hover:text-[#C89B5A] transition-colors"
                    aria-label={label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([section, items], i) => (
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.1 }}
            >
              <h3 className="text-[#FAF8F5] font-semibold mb-5 uppercase tracking-widest text-xs">
                {section}
              </h3>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-[#EADBC8]/55 hover:text-[#C89B5A] transition-colors text-sm"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Info bar */}
        <div className="mt-16 pt-8 border-t border-[#EADBC8]/10 grid md:grid-cols-3 gap-6">
          {[
            { icon: MapPin, text: "Main Road, Chidambaram, Tamil Nadu 608001" },
            { icon: Phone, text: "+91 98765 43210" },
            { icon: Clock, text: "Open Daily: 6:00 AM – 10:30 PM" },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <item.icon className="w-4 h-4 text-[#C89B5A] flex-shrink-0 mt-0.5" />
              <span className="text-[#EADBC8]/50 text-sm">{item.text}</span>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-[#EADBC8]/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#EADBC8]/35 text-sm">
            © 2024 Palagaram Restaurant. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[#EADBC8]/35 text-xs hover:text-[#C89B5A]/70 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
