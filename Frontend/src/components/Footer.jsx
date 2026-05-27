import { Layers, Mail, ArrowUpRight } from 'lucide-react';

export default function Footer({ onOpenContact }) {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Logo & Description */}
          <div className="md:col-span-2 space-y-4">
            <a 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                handleScrollToTop();
              }}
              className="flex items-center gap-2.5 text-2xl font-black text-white cursor-none"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                <Layers className="w-5 h-5 text-white" />
              </div>
              <span>Digi<span className="text-cyan-400">Solution</span></span>
            </a>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              We engineer high-converting sales pipelines, premium designs, target marketing campaigns, and performance SEO to scale companies internationally.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-slate-200 uppercase tracking-widest mb-6">Expertise</h4>
            <ul className="space-y-3">
              {[
                "Business Development",
                "Paid Ads Campaigns",
                "SEO Optimization",
                "App & Web Design",
                "Template Design"
              ].map((link, idx) => (
                <li key={idx}>
                  <button 
                    onClick={onOpenContact}
                    className="text-slate-400 hover:text-cyan-400 text-xs transition-colors cursor-none text-left"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-sm font-bold text-slate-200 uppercase tracking-widest mb-6">Inquiries</h4>
            <ul className="space-y-4">
              <li>
                <a 
                  href="mailto:amanpawar4409@gmail.com" 
                  className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 text-xs transition-colors cursor-none"
                >
                  <Mail className="w-4 h-4 text-cyan-500" />
                  amanpawar4409@gmail.com
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenContact}
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-900 border border-slate-800 text-slate-300 hover:border-cyan-500/50 hover:bg-slate-950 transition-all duration-300 cursor-none"
                >
                  Get Free Consultation
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Horizontal Divider */}
        <div className="border-t border-slate-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs text-center sm:text-left">
            &copy; {currentYear} DigiSolution Agency. All rights reserved. Made for DigiSolution.
          </p>
          <div className="flex items-center gap-4">
            {[
              { 
                icon: (props) => (
                  <svg className={props.className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
                  </svg>
                ), 
                href: "#" 
              },
              { 
                icon: (props) => (
                  <svg className={props.className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                    <rect x="2" y="9" width="4" height="12"/>
                    <circle cx="4" cy="4" r="2"/>
                  </svg>
                ), 
                href: "#" 
              },
              { 
                icon: (props) => (
                  <svg className={props.className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                  </svg>
                ), 
                href: "#" 
              }
            ].map((social, idx) => (
              <a 
                key={idx}
                href={social.href}
                className="w-8 h-8 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-cyan-400 flex items-center justify-center transition-colors cursor-none"
                target="_blank"
                rel="noopener noreferrer"
              >
                <social.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
