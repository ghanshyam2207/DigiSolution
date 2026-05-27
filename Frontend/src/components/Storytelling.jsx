import { Search, PenTool, Rocket, Award, BadgeCheck } from 'lucide-react';

export default function Storytelling({ onOpenContact }) {
  const steps = [
    {
      phase: "Phase 01",
      title: "Audit & Analysis",
      subtitle: "Pinpointing Immediate Growth Triggers",
      icon: Search,
      description: "We audit your advertising campaigns, SEO ranking signals, templates, and product architecture. We reveal exact bottlenecks costing you customers.",
      metric: "Detailed audit report generated in 72h",
      color: "border-cyan-500 text-cyan-400 bg-cyan-500/10"
    },
    {
      phase: "Phase 02",
      title: "UI/UX & Identity Design",
      subtitle: "Creating Visual Authority",
      icon: PenTool,
      description: "Our design team builds high-converting landing templates, Figma mobile layouts, and cohesive graphic materials customized for your target audience.",
      metric: "100% custom-crafted, zero generic templates",
      color: "border-blue-500 text-blue-400 bg-blue-500/10"
    },
    {
      phase: "Phase 03",
      title: "Deploy & Dominate",
      subtitle: "Paid Campaigns & Rank Scaling",
      icon: Rocket,
      description: "We launch strategic Meta and Google Ad configurations while syncing automated keyword indexing to establish top rank positions on search engines.",
      metric: "Lead capturing mechanisms configured live",
      color: "border-indigo-500 text-indigo-400 bg-indigo-500/10"
    },
    {
      phase: "Phase 04",
      title: "Budget Optimization & Scale",
      subtitle: "Achieving Digital Dominance",
      icon: Award,
      description: "We review metrics daily. By shifting budgets to high-conversion copy and optimizing site speeds, we scale your company's revenue on autopilot.",
      metric: "Consistently driving higher ROI outcomes",
      color: "border-purple-500 text-purple-400 bg-purple-500/10"
    }
  ];

  return (
    <section id="journey" className="py-24 relative overflow-hidden bg-slate-950/40 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 reveal-on-scroll">
          <span className="text-xs uppercase tracking-widest text-cyan-400 font-semibold px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
            The Journey
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mt-5 tracking-tight">
            How We Take Your Business From Zero to Scale
          </h2>
          <p className="text-slate-400 mt-4 text-sm sm:text-base leading-relaxed">
            Scaling doesn't happen by chance. We follow a meticulous, repeatable roadmap to transition stagnant brands into market leaders.
          </p>
        </div>

        {/* Timeline Component */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Center Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-800 transform md:-translate-x-1/2" />

          {/* Timeline Nodes */}
          <div className="space-y-12 md:space-y-16">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div 
                  key={index}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  } reveal-on-scroll`}
                >
                  {/* Timeline Indicator Node */}
                  <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full border-2 border-slate-800 bg-slate-950 transform -translate-x-1/2 flex items-center justify-center z-10 shadow-[0_0_10px_rgba(0,0,0,0.8)]">
                    <div className={`w-3.5 h-3.5 rounded-full bg-cyan-500 border border-cyan-400/20`} />
                  </div>

                  {/* Empty space matching width for desktop balance */}
                  <div className="w-full md:w-1/2" />

                  {/* Timeline Card */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <div className="glass rounded-2xl p-6 md:p-8 hover:border-slate-700/60 transition-all duration-300 relative group">
                      {/* Phase Identifier */}
                      <span className="text-[10px] tracking-widest font-black uppercase text-cyan-400 block mb-2">
                        {step.phase}
                      </span>
                      
                      <h3 className="text-xl md:text-2xl font-bold text-slate-100 mb-1 group-hover:text-cyan-300 transition-colors">
                        {step.title}
                      </h3>
                      
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
                        {step.subtitle}
                      </p>

                      <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                        {step.description}
                      </p>

                      {/* Stat/Metric badge inside card */}
                      <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-950/60 border border-slate-800 text-slate-300 text-xs w-fit">
                        <BadgeCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span className="font-medium text-slate-300">{step.metric}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section Footer Call-to-action */}
        <div className="mt-20 text-center reveal-on-scroll">
          <div className="glass max-w-2xl mx-auto p-8 rounded-2xl border border-slate-800/80 bg-slate-900/10 flex flex-col items-center gap-4">
            <h3 className="text-xl font-bold text-slate-100">Ready to write your company's success story?</h3>
            <p className="text-xs text-slate-400 max-w-md">
              Skip months of trial and error. Partner with DigiSolution and secure your business expansion starting today.
            </p>
            <button 
              onClick={onOpenContact}
              className="mt-2 px-8 py-3.5 rounded-xl font-extrabold bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs uppercase tracking-wider transition-all duration-300 hover:scale-[1.02] shadow-[0_0_15px_rgba(6,182,212,0.3)] cursor-none"
            >
              Get Started On Phase 1
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
