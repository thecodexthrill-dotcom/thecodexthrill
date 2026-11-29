"use client";

import React, { useState } from 'react';
import { useCompany } from '@/context/CompanyContext';
import { MegaMenuCategory, NavigationTab } from '@/types/company';
import { 
  Globe, 
  Server, 
  Cpu, 
  Smartphone, 
  Cloud, 
  Layers, 
  CreditCard, 
  Activity, 
  Truck, 
  ShoppingBag, 
  Users, 
  Zap, 
  ShieldCheck, 
  Gauge, 
  FileCheck, 
  Award, 
  Lock, 
  Terminal,
  ArrowRight,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

interface MegaMenuDropdownProps {
  categories: MegaMenuCategory[];
  activeCategoryId?: string;
  onClose: () => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Globe,
  Server,
  Cpu,
  Smartphone,
  Cloud,
  Layers,
  CreditCard,
  Activity,
  Truck,
  ShoppingBag,
  Users,
  Zap,
  ShieldCheck,
  Gauge,
  FileCheck,
  Award,
  Lock,
  Terminal
};

export const MegaMenuDropdown: React.FC<MegaMenuDropdownProps> = ({ 
  categories, 
  activeCategoryId, 
  onClose 
}) => {
  const { setCurrentTab } = useCompany();
  const [selectedCatId, setSelectedCatId] = useState<string>(
    activeCategoryId || categories[0]?.id || 'services'
  );

  const activeCategory = categories.find(c => c.id === selectedCatId) || categories[0];

  const handleItemClick = (tab: NavigationTab) => {
    setCurrentTab(tab);
    onClose();
  };

  if (!activeCategory) return null;

  return (
    <div 
      className="fixed top-[74px] left-1/2 -translate-x-1/2 w-[94vw] max-w-5xl z-50 animate-in fade-in slide-in-from-top-2 duration-150"
      onMouseLeave={onClose}
    >
      {/* Invisible Hover Bridge between Navbar and Dropdown */}
      <div className="absolute -top-3 left-0 right-0 h-4 bg-transparent" />

      {/* 100% Solid Opaque Background Container */}
      <div className="bg-white dark:bg-[#0d0f12] text-[#171714] dark:text-[#f5f4f0] border border-[#dfddd4] dark:border-[#dfb15b]/35 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] dark:shadow-[0_25px_70px_rgba(0,0,0,0.95)] p-5 sm:p-6 max-h-[calc(100vh-100px)] overflow-y-auto">
        
        {/* Top Category Switcher Bar */}
        <div className="flex flex-wrap items-center justify-between pb-3.5 mb-4 border-b border-[#dfddd4] dark:border-[#24282b] gap-3">
          <div className="flex items-center gap-2">
            {categories.map((cat) => {
              const isActive = cat.id === selectedCatId;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCatId(cat.id)}
                  onMouseEnter={() => setSelectedCatId(cat.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                    isActive
                      ? 'bg-[#dfb15b] text-[#080909] font-bold shadow-sm'
                      : 'bg-[#f6f4ee] dark:bg-[#14171a] text-[#5a5953] dark:text-[#b4b2aa] hover:text-[#171714] dark:hover:text-[#f5f4f0] hover:bg-[#edeae0] dark:hover:bg-[#1a1f23] border border-[#dfddd4] dark:border-[#24282b]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => handleItemClick('services')}
            className="text-[11px] font-mono text-[#dfb15b] hover:text-[#b88c38] dark:hover:text-[#f4cc82] flex items-center gap-1 group font-semibold"
          >
            <span>Browse Full Architecture Matrix</span>
            <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Category Description Sub-header */}
        <p className="text-xs text-[#7d7c75] dark:text-[#8e908f] font-mono mb-4">
          {activeCategory.description}
        </p>

        {/* Main Grid: Left 8 cols practice modules, Right 4 cols flagship showcase */}
        <div className="grid grid-cols-12 gap-5 items-stretch">
          
          {/* Left Column: Practice Cards */}
          <div className="col-span-12 lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {activeCategory.items.map((item) => {
              const IconComp = ICON_MAP[item.icon] || Globe;
              return (
                <div
                  key={item.id}
                  onClick={() => handleItemClick(item.tab)}
                  className="group flex items-center gap-3 p-2.5 rounded-xl bg-[#f8f7f2] dark:bg-[#131618] hover:bg-[#efece2] dark:hover:bg-[#191d20] border border-[#dfddd4] dark:border-[#222628] hover:border-[#dfb15b]/60 transition-all cursor-pointer shadow-sm"
                >
                  <div className="w-9 h-9 rounded-lg bg-white dark:bg-[#181b1e] border border-[#dfddd4] dark:border-[#2a2f32] flex items-center justify-center text-[#dfb15b] group-hover:border-[#dfb15b] group-hover:scale-105 transition-all shrink-0">
                    <IconComp size={17} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-xs font-bold text-[#171714] dark:text-[#f5f4f0] group-hover:text-[#dfb15b] transition-colors truncate">
                        {item.title}
                      </h4>
                      {item.badge && (
                        <span className="text-[9px] font-mono uppercase px-1.5 py-0.2 bg-[#dfb15b]/15 text-[#dfb15b] border border-[#dfb15b]/30 rounded shrink-0 font-semibold">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[#7d7c75] dark:text-[#8e908f] truncate mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Featured Editorial Showcase Card */}
          {activeCategory.featuredCard && (
            <div className="col-span-12 lg:col-span-4 bg-gradient-to-b from-[#f8f7f2] to-[#edeae0] dark:from-[#161a1d] dark:to-[#0d0f12] border border-[#dfddd4] dark:border-[#282d30] rounded-xl p-4 flex flex-col justify-between shadow-md">
              <div className="space-y-2.5">
                <div className="flex items-center gap-1.5">
                  <Sparkles size={13} className="text-[#dfb15b]" />
                  <span className="text-[10px] font-mono tracking-wider text-[#dfb15b] uppercase px-2 py-0.5 bg-[#dfb15b]/10 border border-[#dfb15b]/25 rounded-md font-semibold">
                    {activeCategory.featuredCard.tag}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0] leading-snug">
                  {activeCategory.featuredCard.title}
                </h4>

                <p className="text-[11px] text-[#5a5953] dark:text-[#8e908f] leading-relaxed line-clamp-2">
                  {activeCategory.featuredCard.desc}
                </p>

                <div className="pt-1 text-[11px] font-mono text-[#5a5953] dark:text-[#b4b2aa] space-y-1">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 size={13} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>Cryptographic Sign-Off Included</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 size={13} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>99.99% Production SLA Guarantee</span>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => handleItemClick(activeCategory.featuredCard!.actionTab)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 bg-[#dfb15b] hover:bg-[#f4cc82] text-[#080909] text-xs font-bold font-mono uppercase tracking-wider rounded-lg transition-all shadow-sm group"
                >
                  <span>{activeCategory.featuredCard.actionText}</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
