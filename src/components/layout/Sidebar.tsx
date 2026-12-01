import React from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  FileText, 
  Send, 
  Users, 
  HelpCircle, 
  Briefcase, 
  Sliders
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  openSecurityModal: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, openSecurityModal }) => {
  const navItems = [
    { id: 'resume', label: 'ATS Resume Architect', icon: FileText, badge: 'Core' },
    { id: 'tailor', label: 'JD Match & ATS Scorer', icon: Sparkles, badge: 'AI' },
    { id: 'outreach', label: 'Recruiter Outreach', icon: Send, badge: '<300ch' },
    { id: 'interview', label: 'STAR Interview Coach', icon: HelpCircle, badge: 'Prep' },
    { id: 'tracker', label: 'Job Pipeline CRM', icon: Briefcase, badge: 'Track' },
    { id: 'recruiter', label: 'Recruiter Screening', icon: Users, badge: 'Portal' },
    { id: 'settings', label: 'AI Engine Settings', icon: Sliders },
  ];

  return (
    <aside className="w-64 bg-[#0A0E17] border-r border-white/5 flex flex-col shrink-0 no-print">
      {/* Brand Logo & Name */}
      <div className="p-5 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 p-[1px] shadow-lg shadow-emerald-500/20">
            <div className="w-full h-full bg-[#07090E] rounded-[11px] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-emerald-400" />
            </div>
          </div>
          <div>
            <h1 className="font-bold text-base tracking-tight text-white flex items-center gap-1.5">
              TalentPulse <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">AI</span>
            </h1>
            <p className="text-[11px] text-slate-400 font-medium">De-AI Career Platform</p>
          </div>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="p-3 space-y-1 flex-1 overflow-y-auto">
        <div className="px-3 py-2 text-[10px] font-mono uppercase tracking-wider text-slate-500">
          Core Workflows
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-white/[0.03]'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-500'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                  isActive 
                    ? 'bg-emerald-500/20 text-emerald-300' 
                    : 'bg-white/5 text-slate-400'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Security Shield & Status Footer */}
      <div className="p-4 border-t border-white/5 space-y-2">
        <button
          onClick={openSecurityModal}
          className="w-full flex items-center justify-between p-2.5 rounded-lg bg-white/[0.02] border border-white/5 hover:border-emerald-500/30 text-xs text-slate-300 hover:text-emerald-300 transition-all group"
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
            <span className="font-medium">OWASP Security Audit</span>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        </button>

        <div className="px-2 py-1 text-[11px] text-slate-500 flex items-center justify-between font-mono">
          <span>v1.0.0 (Local-First)</span>
          <span className="text-emerald-500">100% Free Tier</span>
        </div>
      </div>
    </aside>
  );
};
