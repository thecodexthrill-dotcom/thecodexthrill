"use client";

import React from 'react';
import { useCompany } from '@/context/CompanyContext';
import { CompanyServiceItem } from '@/types/company';
import { 
  Globe, 
  Server, 
  Cpu, 
  Smartphone, 
  Cloud, 
  Layers, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Code2
} from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const { services, setCurrentTab } = useCompany();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#dfb15b]/10 border border-[#dfb15b]/30 text-xs font-mono text-[#dfb15b]">
          <span>ENGINEERING PRACTICE DIRECTORY</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#171714] dark:text-[#f5f4f0] tracking-tight">
          Specialized Engineering Services
        </h1>
        <p className="text-sm text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
          From full-stack Next.js web applications and autonomous AI agent workflows to mission-critical Kubernetes clouds, we engineer production software built to scale.
        </p>
      </div>

      {/* Services Grid */}
      <div className="space-y-12">
        {services.map((srv: CompanyServiceItem) => (
          <div
            key={srv.id}
            className="bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] rounded-xl p-8 shadow-md dark:shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center hover:border-[#dfb15b]/50 transition-colors"
          >
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-[#dfb15b] uppercase px-2.5 py-0.5 rounded bg-[#dfb15b]/10 border border-[#dfb15b]/20">
                  {srv.category}
                </span>
                <span className="text-xs font-mono text-[#7d7c75] dark:text-[#85857e]">
                  Turnaround: {srv.turnaroundTime}
                </span>
              </div>

              <h2 className="text-2xl font-bold text-[#171714] dark:text-[#f5f4f0]">
                {srv.title}
              </h2>

              <p className="text-sm text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
                {srv.fullDesc}
              </p>

              {/* Features list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {srv.features.map((feat: string, i: number) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-[#5a5953] dark:text-[#b4b2aa]">
                    <CheckCircle2 size={15} className="text-[#dfb15b] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Tech Badges */}
              <div className="pt-2 flex flex-wrap gap-2">
                {srv.techStack.map((tech: string, i: number) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded bg-[#f6f4ee] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] text-[11px] font-mono text-[#7d7c75] dark:text-[#85857e]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#f8f7f2] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] rounded-xl p-6 flex flex-col justify-between text-center space-y-4">
              <div>
                <span className="text-xs font-mono uppercase text-[#7d7c75] dark:text-[#85857e] block">
                  Typical Engagement
                </span>
                <span className="text-3xl font-extrabold text-[#dfb15b] font-mono block mt-1">
                  {srv.startingPrice}
                </span>
                <span className="text-xs text-[#7d7c75] dark:text-[#85857e] mt-1 block">
                  Includes 6 months active SLA & code warranty
                </span>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => setCurrentTab('estimator')}
                  className="w-full py-2.5 rounded-lg bg-[#dfb15b] text-[#080909] font-bold text-xs hover:bg-[#f4cc82] transition-colors font-mono shadow-sm"
                >
                  Configure Sprint Scope
                </button>
                <button
                  onClick={() => setCurrentTab('contact')}
                  className="w-full py-2.5 rounded-lg bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] text-[#171714] dark:text-[#f5f4f0] text-xs font-medium hover:border-[#dfb15b]/40 transition-colors"
                >
                  Book Technical Discovery
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
