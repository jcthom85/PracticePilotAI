import React, { useState } from 'react';
import { 
  Building, 
  Bell, 
  Database, 
  Users, 
  Save, 
  ToggleLeft, 
  ToggleRight, 
  CheckCircle2,
  RefreshCw,
  Clock,
  Smartphone
} from 'lucide-react';
import { NotifyFn } from '../types';

interface SettingsViewProps {
    notify: NotifyFn;
}

const SettingsView: React.FC<SettingsViewProps> = ({ notify }) => {
  const [activeTab, setActiveTab] = useState<'general' | 'automations' | 'integrations'>('automations');
  const [isSaving, setIsSaving] = useState(false);

  // Mock states for toggles
  const [autoRecall, setAutoRecall] = useState(true);
  const [autoGapFill, setAutoGapFill] = useState(true);
  
  // AI Persona State
  const [aiPersona, setAiPersona] = useState<'friendly' | 'professional' | 'urgent'>('friendly');

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
        setIsSaving(false);
        notify("Settings saved successfully.", "success");
    }, 800);
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex justify-between items-center no-print">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
          <p className="text-slate-500">Configure your digital front desk</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-all shadow-sm active:scale-95 disabled:opacity-70 disabled:active:scale-100"
        >
          {isSaving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {isSaving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Navigation Sidebar */}
        <div className="w-full lg:w-64 flex flex-col gap-2">
          <button 
            onClick={() => setActiveTab('general')}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'general' ? 'bg-white shadow-sm text-teal-700 border border-slate-200' : 'text-slate-500 hover:bg-slate-100'}`}
          >
            <Building className="w-4 h-4" /> Practice Profile
          </button>
          <button 
            onClick={() => setActiveTab('automations')}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'automations' ? 'bg-white shadow-sm text-teal-700 border border-slate-200' : 'text-slate-500 hover:bg-slate-100'}`}
          >
            <Bell className="w-4 h-4" /> Automations & AI
          </button>
          <button 
            onClick={() => setActiveTab('integrations')}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'integrations' ? 'bg-white shadow-sm text-teal-700 border border-slate-200' : 'text-slate-500 hover:bg-slate-100'}`}
          >
            <Database className="w-4 h-4" /> Data Sync
          </button>
          <button 
            disabled
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-400 cursor-not-allowed opacity-60"
          >
            <Users className="w-4 h-4" /> Team Management <span className="text-[10px] bg-slate-200 px-1 rounded">PRO</span>
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 w-full bg-white border border-slate-200 rounded-xl shadow-sm p-8 min-h-[500px]">
          
          {/* AUTOMATIONS TAB */}
          {activeTab === 'automations' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">Automation Rules</h3>
                <p className="text-sm text-slate-500">Control how and when the AI contacts your patients.</p>
              </div>

              <div className="space-y-6">
                {/* Recall Toggle */}
                <div className="flex items-start justify-between p-4 border border-slate-100 rounded-xl bg-slate-50 hover:border-teal-200 transition-colors">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-900">Hygiene Recall</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${autoRecall ? 'bg-teal-100 text-teal-700' : 'bg-slate-200 text-slate-500'}`}>
                            {autoRecall ? 'ACTIVE' : 'PAUSED'}
                        </span>
                    </div>
                    <p className="text-sm text-slate-500 max-w-md">Automatically send SMS/Email reminders to patients overdue for 6-month cleaning.</p>
                  </div>
                  <button onClick={() => setAutoRecall(!autoRecall)} className="text-teal-600 hover:text-teal-700 transition-colors">
                    {autoRecall ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8 text-slate-300" />}
                  </button>
                </div>

                {/* Gap Fill Toggle */}
                <div className="flex items-start justify-between p-4 border border-slate-100 rounded-xl bg-slate-50 hover:border-teal-200 transition-colors">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-900">Smart Gap Fill</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${autoGapFill ? 'bg-teal-100 text-teal-700' : 'bg-slate-200 text-slate-500'}`}>
                            {autoGapFill ? 'ACTIVE' : 'PAUSED'}
                        </span>
                    </div>
                    <p className="text-sm text-slate-500 max-w-md">Identify cancellations within 48 hours and automatically text waitlisted patients.</p>
                  </div>
                  <button onClick={() => setAutoGapFill(!autoGapFill)} className="text-teal-600 hover:text-teal-700 transition-colors">
                    {autoGapFill ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8 text-slate-300" />}
                  </button>
                </div>

                {/* Settings Inputs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Recall Lead Time</label>
                        <select className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:ring-2 focus:ring-teal-500 outline-none">
                            <option>2 weeks before due date</option>
                            <option>1 month before due date</option>
                            <option>On due date</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Daily Max Messages</label>
                        <input type="number" defaultValue={50} className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:ring-2 focus:ring-teal-500 outline-none" />
                        <p className="text-xs text-slate-400 mt-1">Prevents spam flagging.</p>
                    </div>
                </div>

                {/* AI Persona */}
                <div>
                     <label className="block text-xs font-semibold text-slate-500 uppercase mb-3">AI Voice / Persona</label>
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                         {/* Persona: Friendly */}
                         <div 
                             onClick={() => setAiPersona('friendly')}
                             className={`p-3 rounded-lg cursor-pointer transition-all border-2 ${
                                 aiPersona === 'friendly' 
                                 ? 'border-teal-500 bg-teal-50' 
                                 : 'border-slate-200 hover:border-teal-300'
                             }`}
                         >
                             <div className={`font-bold text-sm ${aiPersona === 'friendly' ? 'text-teal-900' : 'text-slate-700'}`}>Friendly & Casual</div>
                             <p className={`text-xs mt-1 ${aiPersona === 'friendly' ? 'text-teal-700' : 'text-slate-500'}`}>"Hey Sarah! It's time for your cleaning..."</p>
                         </div>

                         {/* Persona: Professional */}
                         <div 
                             onClick={() => setAiPersona('professional')}
                             className={`p-3 rounded-lg cursor-pointer transition-all border-2 ${
                                 aiPersona === 'professional' 
                                 ? 'border-teal-500 bg-teal-50' 
                                 : 'border-slate-200 hover:border-teal-300'
                             }`}
                         >
                             <div className={`font-bold text-sm ${aiPersona === 'professional' ? 'text-teal-900' : 'text-slate-700'}`}>Professional</div>
                             <p className={`text-xs mt-1 ${aiPersona === 'professional' ? 'text-teal-700' : 'text-slate-500'}`}>"Dear Sarah, this is a reminder..."</p>
                         </div>

                         {/* Persona: Urgent */}
                         <div 
                             onClick={() => setAiPersona('urgent')}
                             className={`p-3 rounded-lg cursor-pointer transition-all border-2 ${
                                 aiPersona === 'urgent' 
                                 ? 'border-teal-500 bg-teal-50' 
                                 : 'border-slate-200 hover:border-teal-300'
                             }`}
                         >
                             <div className={`font-bold text-sm ${aiPersona === 'urgent' ? 'text-teal-900' : 'text-slate-700'}`}>Urgent</div>
                             <p className={`text-xs mt-1 ${aiPersona === 'urgent' ? 'text-teal-700' : 'text-slate-500'}`}>"Action required regarding your appointment..."</p>
                         </div>
                     </div>
                </div>
              </div>
            </div>
          )}

          {/* INTEGRATIONS TAB */}
          {activeTab === 'integrations' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
               <div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">Data Synchronization</h3>
                <p className="text-sm text-slate-500">Monitor your connection to the local practice management software.</p>
              </div>

              <div className="bg-slate-900 text-white rounded-xl p-6 relative overflow-hidden">
                  <div className="relative z-10 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center backdrop-blur-sm">
                              <Database className="w-6 h-6 text-teal-400" />
                          </div>
                          <div>
                              <h4 className="font-bold text-lg">Dentrix G7 (Local)</h4>
                              <div className="flex items-center gap-2 text-sm text-slate-300">
                                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                  Connected • Last sync 2 mins ago
                              </div>
                          </div>
                      </div>
                      <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors border border-white/10">
                          Force Sync
                      </button>
                  </div>
                  
                  {/* Visual Connector Line */}
                  <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center text-xs text-slate-400 font-mono">
                      <span>OFFICE-PC-01 (192.168.1.105)</span>
                      <div className="flex-1 mx-4 h-px bg-gradient-to-r from-teal-500/50 via-teal-400 to-teal-500/50"></div>
                      <span>CLOUD AGENT</span>
                  </div>
              </div>

              <div className="border border-slate-200 rounded-xl p-6">
                  <h4 className="font-bold text-slate-900 mb-4">Sync Logs</h4>
                  <div className="space-y-3">
                      {[1, 2, 3].map((_, i) => (
                          <div key={i} className="flex items-center justify-between text-sm py-2 border-b border-slate-50 last:border-0">
                              <div className="flex items-center gap-3">
                                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                  <span className="text-slate-700">Successful batch upload (Patients, Schedule)</span>
                              </div>
                              <span className="text-slate-400 font-mono text-xs">Oct 24, 08:{30 - (i * 15)} AM</span>
                          </div>
                      ))}
                  </div>
              </div>
            </div>
          )}

          {/* GENERAL TAB */}
          {activeTab === 'general' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">Practice Details</h3>
                    <p className="text-sm text-slate-500">This information appears in your automated messages.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Practice Name</label>
                        <input type="text" defaultValue="Lumina Dental" className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:ring-2 focus:ring-teal-500 outline-none" />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Phone Number</label>
                        <input type="text" defaultValue="(555) 123-4567" className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:ring-2 focus:ring-teal-500 outline-none" />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Office Address</label>
                        <input type="text" defaultValue="1234 Smile Way, Suite 100, San Francisco, CA" className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:ring-2 focus:ring-teal-500 outline-none" />
                    </div>
                </div>

                <div className="pt-6 border-t border-slate-100">
                    <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <Clock className="w-4 h-4 text-slate-500" /> Office Hours
                    </h4>
                    <div className="grid grid-cols-2 gap-4 max-w-md">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(day => (
                            <div key={day} className="flex items-center justify-between text-sm">
                                <span className="font-medium text-slate-600 w-12">{day}</span>
                                <div className="flex gap-2">
                                    <input type="text" defaultValue="08:00" className="w-16 p-1 bg-white border border-slate-200 rounded text-center text-xs text-slate-900" />
                                    <span className="text-slate-400">-</span>
                                    <input type="text" defaultValue={day === 'Fri' ? '14:00' : '17:00'} className="w-16 p-1 bg-white border border-slate-200 rounded text-center text-xs text-slate-900" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default SettingsView;