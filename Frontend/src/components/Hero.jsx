import { ArrowRight, Sparkles, TrendingUp, ShieldCheck, Zap } from 'lucide-react';

export default function Hero({ onOpenContact }) {
  const handleScrollToServices = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      const headerOffset = 80;
      const elementPosition = servicesSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Visual background grids & orbs */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-60 z-0" />
      
      {/* Glowing background shapes */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] animate-pulse-slow z-0" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] animate-pulse-slow delay-1000 z-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
        
        {/* Animated Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 backdrop-blur-md mb-8 animate-float shadow-[0_0_15px_rgba(6,182,212,0.05)] reveal-on-scroll">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-semibold text-slate-300 tracking-wide">
            Your Digital Growth & Development Partners
          </span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 max-w-5xl leading-[1.1] reveal-on-scroll reveal-delay-100">
          Scale Your Business to
          <span className="block mt-2 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent text-glow-cyan">
            New Digital Heights
          </span>
        </h1>

        {/* Hero Description */}
        <p className="text-base sm:text-lg md:text-xl text-slate-400 max-w-3xl mb-10 leading-relaxed reveal-on-scroll reveal-delay-200">
          We help brands dominate their market through high-performance <span className="text-slate-200 font-semibold">Business Development</span>, targeted <span className="text-slate-200 font-semibold">Paid Ads</span>, expert <span className="text-slate-200 font-semibold">SEO</span>, and state-of-the-art <span className="text-slate-200 font-semibold">App & Web Designs</span>.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-16 reveal-on-scroll reveal-delay-300">
          <button
            onClick={onOpenContact}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-[0_4px_20px_rgba(6,182,212,0.35)] transition-all duration-300 hover:scale-[1.02] active:scale-95 group cursor-none"
          >
            Start Growing Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={handleScrollToServices}
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-950 text-slate-300 transition-all duration-300 cursor-none"
          >
            Explore Services
          </button>
        </div>

        {/* Trust Metrics / Micro-features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl border-t border-slate-900 pt-10 reveal-on-scroll reveal-delay-400">
          {[
            { icon: TrendingUp, title: "10x Lead Scale", desc: "Data-driven advertising campaigns that convert." },
            { icon: ShieldCheck, title: "Industry Standard SEO", desc: "Clean keyword strategies to top search ranks." },
            { icon: Zap, title: "Bespoke App & Templates", desc: "State-of-the-art designs tailormade for you." }
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-4 text-left p-4 rounded-xl hover:bg-slate-900/20 transition-all duration-300">
              <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shrink-0">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider">{item.title}</h4>
                <p className="text-xs text-slate-400 mt-1 leading-normal">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
