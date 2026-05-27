import { LineChart, Megaphone, Globe, LayoutTemplate, Smartphone, Check } from 'lucide-react';

export default function Services({ onOpenContact }) {
  const serviceList = [
    {
      icon: LineChart,
      title: "Business Development",
      description: "Accelerate your market penetration. We establish strong partnerships, map growth opportunities, and structure scalable sales pipelines.",
      bullets: ["Partnership Development", "Sales Pipeline Audit", "Client Acquisition Strategy"],
      color: "from-cyan-500 to-blue-500"
    },
    {
      icon: Megaphone,
      title: "Internet & Paid Ads",
      description: "Stop wasting money on blind ads. We build hyper-targeted campaigns across Google, Meta, and YouTube to capture active buyers and scale ROI.",
      bullets: ["Meta & Instagram Ads", "Google Search & Display", "Retargeting Funnels"],
      color: "from-blue-500 to-indigo-500"
    },
    {
      icon: Globe,
      title: "SEO Optimization",
      description: "Secure long-term organic traffic. Our technical SEO and content frameworks push your website to the top of Google rankings.",
      bullets: ["Keyword Research", "On-Page & Off-Page SEO", "Site Speed & Core Web Vitals"],
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: LayoutTemplate,
      title: "Template Design",
      description: "Convert visitors into clients. We design bespoke landing page templates, pitch decks, and brand identity kits optimized for high conversion rates.",
      bullets: ["Landing Page Templates", "Corporate Pitch Decks", "Branding Design Systems"],
      color: "from-purple-500 to-rose-500"
    },
    {
      icon: Smartphone,
      title: "App & Web Design",
      description: "Aesthetic, user-centric interfaces. We design highly polished prototypes and complete frontends for modern web and mobile apps.",
      bullets: ["iOS & Android Mobile Layouts", "Interactive Figma Prototyping", "Modern UI/UX Engineering"],
      color: "from-rose-500 to-cyan-500"
    }
  ];

  return (
    <section id="services" className="py-24 relative overflow-hidden bg-slate-950">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 reveal-on-scroll">
          <span className="text-xs uppercase tracking-widest text-cyan-400 font-bold px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20">
            Our Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mt-5 tracking-tight">
            High-Performance Solutions for Modern Businesses
          </h2>
          <p className="text-slate-400 mt-4 text-base sm:text-lg leading-relaxed">
            We focus on what drives real revenue. No vanity metrics, just high-converting design, targeted visibility, and strategic growth.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center items-stretch mb-16">
          {serviceList.map((service, index) => (
            <div 
              key={index} 
              className="glass glass-hover rounded-2xl p-8 flex flex-col justify-between text-left relative overflow-hidden group reveal-on-scroll"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Corner gradient blur accent on hover */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-500 pointer-events-none`} />
              
              <div>
                {/* Icon box */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} p-0.5 flex items-center justify-center mb-6 shadow-lg`}>
                  <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-slate-100 group-hover:text-cyan-400 transition-colors duration-300">
                    <service.icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-cyan-300 transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Bullets */}
                <ul className="space-y-2 mb-8">
                  {service.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-xs text-slate-300">
                      <span className="w-4 h-4 rounded-full bg-cyan-950 border border-cyan-500/30 flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 text-cyan-400" />
                      </span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Call to action within card */}
              <button 
                onClick={onOpenContact}
                className="w-full py-3 rounded-xl border border-slate-800 bg-slate-950/50 hover:bg-slate-900 text-xs font-semibold text-slate-300 group-hover:text-cyan-400 group-hover:border-cyan-500/30 transition-all duration-300 flex items-center justify-center gap-2 cursor-none"
              >
                Inquire Service
              </button>
            </div>
          ))}

          {/* Quick Contact CTA Card */}
          <div 
            className="glass rounded-2xl p-8 flex flex-col justify-center items-center text-center border-dashed border-2 border-slate-800 bg-slate-950/20 group reveal-on-scroll md:col-span-2 lg:col-span-1"
            style={{ transitionDelay: `${serviceList.length * 100}ms` }}
          >
            <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6 animate-float">
              <Megaphone className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-100 mb-2">Have a Custom Project?</h3>
            <p className="text-sm text-slate-400 max-w-xs mb-8 leading-relaxed">
              We specialize in custom web tools, growth advisory, and performance ad scaling strategies.
            </p>
            <button 
              onClick={onOpenContact}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-xs font-bold text-white shadow-lg transition-all duration-300 hover:scale-[1.02] cursor-none"
            >
              Consult Our Strategist
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
