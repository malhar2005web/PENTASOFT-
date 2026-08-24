import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#DC2626] via-[#C51A1A] to-[#A81515] text-white py-16 text-xs font-mono border-t border-red-400/40 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/20">
          
          {/* Brand Info & Social Media */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3.5">
              <img 
                src="/logo.png" 
                alt="Planex Software Logo" 
                className="h-11 w-auto object-contain drop-shadow-md bg-white p-1 rounded-lg"
              />
              <div className="flex flex-col">
                <span className="font-extrabold text-white text-base tracking-tight">
                  Planex <span className="text-white/80 font-normal">Software</span>
                </span>
                <span className="text-[10px] text-white/90 font-mono font-bold">PLANEX SOFTWARE • ESTD. 1994</span>
              </div>
            </div>
            <p className="text-white/90 text-xs font-sans max-w-sm leading-relaxed">
              Leading provider of Ready Mix Concrete (RMC), Crusher Management, ERP, TeamPulse workforce tracking, E-Invoicing, and customized business software solutions across India since 1994.
            </p>
            <div className="text-[11px] text-white/90 font-mono">
              <span>GSTIN: </span><span className="text-white font-black">27AABPJ2329N1ZM</span>
            </div>

            {/* Social Media Links */}
            <div className="pt-3">
              <div className="text-[11px] font-bold text-white/80 uppercase tracking-wider mb-2.5">
                Connect With Us
              </div>
              <div className="flex items-center space-x-3">
                {/* LinkedIn Link */}
                <a
                  href="https://www.linkedin.com/in/planex-software-55290b430/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#0A66C2] transition-all font-bold text-xs shadow-sm border border-white/20"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.6 1.6 0 0 0-1.6 1.6 1.6 1.6 0 0 0 1.6 1.6 1.6 1.6 0 0 0 1.6-1.6 1.6 1.6 0 0 0-1.6-1.6Z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>

                {/* Facebook Link */}
                <a
                  href="https://www.facebook.com/profile.php?id=61593948772519"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#1877F2] transition-all font-bold text-xs shadow-sm border border-white/20"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02Z" />
                  </svg>
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </div>

          {/* Direct Contact, WhatsApp & Address */}
          <div className="space-y-3">
            <div className="text-white font-black text-xs uppercase tracking-wider mb-2">
              Registered Office & Contacts
            </div>
            
            <div className="flex items-start space-x-2.5 text-white/90 py-0.5 font-sans text-xs leading-relaxed">
              <MapPin className="w-4 h-4 text-white shrink-0 mt-0.5" />
              <span>501-502, Bldg No. 6, Sector-3, Shanti Garden, Near New MHADA Buildings, Srishti, Mira Road - 401107, Mumbai, India</span>
            </div>

            <div className="space-y-1.5 pt-2">
              {/* WhatsApp Number */}
              <a 
                href="https://wa.me/919082270423" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2.5 text-white/90 hover:text-white transition-colors py-0.5 group"
              >
                <div className="w-4 h-4 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 fill-white group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24M8.53 7.33c-.2 0-.43.08-.66.33-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.76 2.68 4.26 3.76.6.26 1.06.41 1.42.53.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.19.21-.58.21-1.09.15-1.19-.06-.1-.23-.17-.48-.29s-1.48-.73-1.71-.81c-.23-.08-.4-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.14-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.44s-.56-1.35-.77-1.85c-.2-.48-.41-.42-.56-.43h-.48Z"/>
                  </svg>
                </div>
                <span>WhatsApp: +91 90822 70423</span>
              </a>

              {/* Phone Numbers */}
              <a 
                href="tel:+919821027060" 
                className="flex items-center space-x-2.5 text-white/90 hover:text-white transition-colors py-0.5"
              >
                <Phone className="w-4 h-4 text-white shrink-0" />
                <span>+91 98210 27060 / +91 96645 40011</span>
              </a>

              {/* Email 1 */}
              <a 
                href="mailto:joshi@pentasoftconsultancy.com" 
                className="flex items-center space-x-2.5 text-white/90 hover:text-white transition-colors py-0.5"
              >
                <Mail className="w-4 h-4 text-white shrink-0" />
                <span>joshi@pentasoftconsultancy.com</span>
              </a>

              {/* Email 2 */}
              <a 
                href="mailto:rekha@pentasoftconsultancy.com" 
                className="flex items-center space-x-2.5 text-white/90 hover:text-white transition-colors py-0.5"
              >
                <Mail className="w-4 h-4 text-white shrink-0" />
                <span>rekha@pentasoftconsultancy.com</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3 md:text-right">
            <div className="text-white font-black text-xs uppercase tracking-wider mb-2">
              Product Navigation
            </div>
            <div className="flex flex-col space-y-2 text-xs font-semibold">
              <a href="#what-we-do" className="text-white/90 hover:text-white transition-colors">Penta Product Suite</a>
              <a href="#who-we-serve" className="text-white/90 hover:text-white transition-colors">Industries We Serve</a>
              <a href="#about-us" className="text-white/90 hover:text-white transition-colors">Our Vision & Heritage</a>
              <a href="#contact" className="text-white/90 hover:text-white transition-colors">Schedule Product Demo</a>
            </div>
          </div>

        </div>

        {/* Bottom SLA and Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/80">
          <div>
            © {new Date().getFullYear()} Planex Software. All rights reserved.
          </div>
          <div className="flex items-center space-x-2 text-white font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse shadow-[0_0_8px_#6EE7B7]"></span>
            <span>Serving Clients Pan-India Since 1994</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
