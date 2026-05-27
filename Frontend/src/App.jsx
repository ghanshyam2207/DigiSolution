import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Storytelling from './components/Storytelling';
import ContactModal from './components/ContactModal';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';
import useScrollReveal from './hooks/useScrollReveal';
import { Shield, Sparkles, Zap, Flame } from 'lucide-react';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  // Trigger Scroll Reveal Animations
  useScrollReveal();

  // Auto popup modal after 1.2 seconds on page load
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsContactOpen(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Smooth Trailing Circle Cursor */}
      <CustomCursor />

      {/* Glassmorphic Navbar */}
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      {/* Main Page Layout */}
      <main className="relative min-h-screen bg-slate-950 text-slate-100 overflow-hidden">
        {/* Floating gradient circles for premium aesthetic */}
        <div className="absolute top-[10%] right-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-[40%] left-[-10%] w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-[20%] right-[-10%] w-[450px] h-[450px] bg-purple-500/5 rounded-full blur-[130px] pointer-events-none" />

        {/* Hero Section */}
        <Hero onOpenContact={() => setIsContactOpen(true)} />

        {/* Services Section */}
        <Services onOpenContact={() => setIsContactOpen(true)} />

        {/* Storytelling Roadmap Section */}
        <Storytelling onOpenContact={() => setIsContactOpen(true)} />

        {/* Why Choose Us Section */}
        <section id="why-us" className="py-24 relative overflow-hidden bg-slate-950 border-t border-slate-900">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-20 reveal-on-scroll">
              <span className="text-xs uppercase tracking-widest text-cyan-400 font-semibold px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                Our Advantage
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mt-5 tracking-tight">
                Designed for Speed. Engineered for Conversion.
              </h2>
              <p className="text-slate-400 mt-4 text-sm sm:text-base leading-relaxed">
                We combine creative template designing, technical SEO depth, high-converting ad layouts, and professional mobile app UI/UX to maximize your market valuation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Zap, title: "100% Custom Design", desc: "No generic templates. Every pixel is tailored to establish authority in your niche." },
                { icon: Flame, title: "Conversion Focused", desc: "Every structure is optimized for high CTR and lead generation, turning clicks into cash flow." },
                { icon: Shield, title: "Technical Supremacy", desc: "We build with clean code, modern stacks (React/Tailwind) and absolute performance focus." },
                { icon: Sparkles, title: "Integrated Growth", desc: "From advertising funnels to SEO rank scaling, we cover all business development aspects." }
              ].map((item, idx) => (
                <div 
                  key={idx} 
                  className="glass rounded-2xl p-6 hover:border-cyan-500/30 transition-all duration-300 group reveal-on-scroll" 
                  style={{ transitionDelay: `${idx * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400 mb-6 group-hover:bg-cyan-500/10 group-hover:border-cyan-500/30 transition-colors">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-100 mb-3 group-hover:text-cyan-300 transition-colors">{item.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer onOpenContact={() => setIsContactOpen(true)} />

      {/* Global Contact Form Modal */}
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </>
  );
}
