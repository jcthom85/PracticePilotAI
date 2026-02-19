import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import RecallView from './components/RecallView';
import AnalyticsView from './components/AnalyticsView';
import ScheduleView from './components/ScheduleView';
import SettingsView from './components/SettingsView';
import { ViewState } from './types';
import { MOCK_METRICS, MOCK_TASKS } from './constants';
import { Menu, CheckCircle2, AlertCircle, Info } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notification, setNotification] = useState<{message: string, type: 'success' | 'error' | 'info'} | null>(null);
  
  const notify = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
      setNotification({ message, type });
      setTimeout(() => setNotification(null), 3000);
  };

  const handleNavigate = (view: ViewState) => {
      setCurrentView(view);
      setSidebarOpen(false);
  };

  const renderContent = () => {
    switch (currentView) {
      case ViewState.DASHBOARD:
        return <Dashboard 
                  metrics={MOCK_METRICS} 
                  tasks={MOCK_TASKS} 
                  notify={notify} 
                  onNavigate={handleNavigate} 
               />;
      case ViewState.RECALL:
        return <RecallView notify={notify} />;
      case ViewState.ANALYTICS:
        return <AnalyticsView />;
      case ViewState.SCHEDULE:
        return <ScheduleView notify={notify} />;
      case ViewState.SETTINGS:
        return <SettingsView notify={notify} />;
      default:
        return <div className="p-12 text-center text-slate-500">Feature coming soon</div>;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden relative">
      {/* Toast Notification */}
      {notification && (
          <div className="fixed top-6 right-6 z-[100] animate-in fade-in slide-in-from-top-5 duration-300">
              <div className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg border ${
                  notification.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' :
                  notification.type === 'error' ? 'bg-rose-50 border-rose-200 text-rose-800' :
                  'bg-slate-800 border-slate-700 text-white'
              }`}>
                  {notification.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> :
                   notification.type === 'error' ? <AlertCircle className="w-5 h-5" /> :
                   <Info className="w-5 h-5" />}
                  <span className="font-medium text-sm">{notification.message}</span>
              </div>
          </div>
      )}

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar 
        currentView={currentView} 
        onNavigate={handleNavigate} 
        isOpen={sidebarOpen}
        notify={notify}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Header */}
        <div className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center gap-3">
            <button 
                onClick={() => setSidebarOpen(true)}
                className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-lg"
            >
                <Menu className="w-6 h-6" />
            </button>
            <span className="font-bold text-lg text-slate-900">PracticePilot</span>
        </div>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
            <div className="max-w-7xl mx-auto h-full">
                {renderContent()}
            </div>
        </main>
      </div>
    </div>
  );
};

export default App;