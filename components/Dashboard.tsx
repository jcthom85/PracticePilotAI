import React, { useState } from 'react';
import { Metric, Task, NotifyFn, ViewState } from '../types';
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  CheckCircle2, 
  AlertTriangle,
  Wallet,
  ArrowRight,
  ShieldAlert,
  Sparkles,
  RefreshCw
} from 'lucide-react';

interface DashboardProps {
  metrics: Metric[];
  tasks: Task[];
  notify: NotifyFn;
  onNavigate: (view: ViewState) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ metrics, tasks, notify, onNavigate }) => {
  const [fillingGap, setFillingGap] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
        setIsRefreshing(false);
        notify("Data synchronized with PMS.", "success");
    }, 1000);
  };

  const handleAutoFill = () => {
    setFillingGap(true);
    setTimeout(() => {
        setFillingGap(false);
        notify("Success: 2 Waitlist patients contacted via SMS.", "success");
    }, 1500);
  };

  const handleTaskAction = (task: Task) => {
      if (task.type === 'gap') {
          notify("Opening Smart Schedule...", "info");
          onNavigate(ViewState.SCHEDULE);
      } else if (task.type === 'retention') {
          notify("Opening Recall Center...", "info");
          onNavigate(ViewState.RECALL);
      } else if (task.type === 'collection') {
          notify(`Payment link sent to patient for $${task.revenueImpact}`, "success");
      } else {
          notify("Task marked in progress.", "success");
      }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4" />;
      case 'down': return <TrendingDown className="w-4 h-4" />;
      default: return <Minus className="w-4 h-4" />;
    }
  };

  const getTaskIcon = (type: string) => {
    switch (type) {
      case 'gap': return <Sparkles className="w-5 h-5 text-purple-600" />;
      case 'retention': return <ShieldAlert className="w-5 h-5 text-amber-600" />;
      case 'collection': return <Wallet className="w-5 h-5 text-emerald-600" />;
      case 'admin': return <CheckCircle2 className="w-5 h-5 text-slate-500" />;
      default: return <CheckCircle2 className="w-5 h-5 text-slate-500" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between no-print">
        <div>
            <h1 className="text-2xl font-bold text-slate-900">Practice Overview</h1>
            <p className="text-sm text-slate-500">Live metrics & priority actions</p>
        </div>
        <div className="flex gap-2">
            <button 
                onClick={handleRefresh}
                className="flex items-center gap-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors shadow-sm"
            >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                {isRefreshing ? 'Syncing...' : 'Refresh Data'}
            </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 break-inside-avoid">
        {metrics.map((metric, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-medium text-slate-500">{metric.label}</p>
              <div className={`p-2 rounded-lg bg-${metric.color}-50`}>
                 <div className={`w-2 h-2 rounded-full bg-${metric.color}-500`}></div>
              </div>
            </div>
            <div className="flex items-end justify-between">
              <h3 className="text-2xl font-bold text-slate-900">{metric.value}</h3>
              <div className={`flex items-center gap-1 text-sm font-medium ${
                metric.trend === 'up' ? 'text-emerald-600' : 
                metric.trend === 'down' ? 'text-rose-600' : 'text-slate-600'
              }`}>
                {getTrendIcon(metric.trend)}
                <span>{metric.trendValue}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Morning Huddle Critical Intel */}
        <div className="lg:col-span-2 space-y-6">
            
            {/* Smart Action Queue */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden break-inside-avoid">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                    <div>
                        <h2 className="font-bold text-lg text-slate-900">Smart Action Queue</h2>
                        <p className="text-xs text-slate-500">Prioritized by Revenue Impact & Risk</p>
                    </div>
                    <div className="flex gap-2">
                        <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded-full uppercase tracking-wider">
                            {tasks.length} Pending Actions
                        </span>
                    </div>
                </div>
                <div className="divide-y divide-slate-50">
                    {tasks.map((task) => (
                    <div 
                        key={task.id} 
                        className={`p-4 transition-colors flex items-center gap-4 group cursor-pointer border-l-4 ${
                            task.type === 'gap' ? 'border-l-purple-500 hover:bg-purple-50' :
                            task.type === 'retention' ? 'border-l-amber-500 hover:bg-amber-50' :
                            task.type === 'collection' ? 'border-l-emerald-500 hover:bg-emerald-50' :
                            'border-l-slate-300 hover:bg-slate-50'
                        }`}
                        onClick={() => handleTaskAction(task)}
                    >
                        <div className="p-2 rounded-full bg-white shadow-sm border border-slate-100">
                            {getTaskIcon(task.type)}
                        </div>
                        
                        <div className="flex-1">
                            <div className="flex items-center gap-2">
                                <p className="text-sm font-bold text-slate-900">{task.title}</p>
                                {task.revenueImpact && (
                                    <span className="text-[10px] font-bold bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded border border-emerald-200">
                                        +${task.revenueImpact}
                                    </span>
                                )}
                                {task.insuranceStatus && (
                                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${
                                        task.insuranceStatus === 'verified' ? 'bg-blue-100 text-blue-700 border-blue-200' : 'bg-orange-100 text-orange-700 border-orange-200'
                                    }`}>
                                        Ins: {task.insuranceStatus}
                                    </span>
                                )}
                            </div>
                            <p className="text-xs text-slate-500">{task.subtitle}</p>
                        </div>

                        <button 
                            onClick={(e) => {
                                e.stopPropagation();
                                handleTaskAction(task);
                            }}
                            className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-slate-900 text-white rounded-lg shadow hover:bg-slate-800 transition-all opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0"
                        >
                            {task.type === 'gap' || task.type === 'retention' ? 'Open' : 'Execute'} <ArrowRight className="w-3 h-3" />
                        </button>
                    </div>
                    ))}
                </div>
            </div>

            {/* Critical Alerts */}
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex items-start gap-4 break-inside-avoid">
                <div className="p-2 bg-amber-100 rounded-lg text-amber-600">
                    <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="font-bold text-amber-900 text-sm">Clinical Attention Required</h3>
                    <ul className="mt-2 space-y-1 text-xs text-amber-800">
                        <li>• <strong>Sarah Connors (10:30 AM)</strong> - Anxiety; Setup Nitrous.</li>
                        <li>• <strong>Bob Vance (11:00 AM)</strong> - Verify insurance eligibility (Delta).</li>
                    </ul>
                </div>
            </div>
        </div>

        {/* Side Widgets */}
        <div className="space-y-6">
            {/* Collections Widget */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 break-inside-avoid">
                 <div className="flex items-center gap-3 mb-4">
                     <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600"><Wallet className="w-4 h-4" /></div>
                     <h3 className="font-bold text-slate-900">Collections Watch</h3>
                 </div>
                 <div className="space-y-4">
                     <div className="flex justify-between items-center text-sm">
                         <span className="text-slate-500">Daily Goal</span>
                         <span className="font-bold text-slate-900">$2,500</span>
                     </div>
                     <div className="w-full bg-slate-100 rounded-full h-2">
                         <div className="bg-emerald-500 h-2 rounded-full" style={{width: '65%'}}></div>
                     </div>
                     <p className="text-xs text-slate-500 text-center">65% Collected ($1,625)</p>
                 </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-xl shadow-lg p-6 text-white relative overflow-hidden break-inside-avoid">
                <div className="relative z-10">
                    <h3 className="font-bold text-lg mb-2">Tomorrow's Gaps</h3>
                    <div className="flex items-center gap-4 mb-4">
                         <div className="text-3xl font-bold">2</div>
                         <div className="text-indigo-200 text-sm">Open<br/>Slots</div>
                    </div>
                    <p className="text-sm text-indigo-100 mb-4">
                        Potential Revenue Loss: <strong>$850</strong>
                    </p>
                    <button 
                        onClick={handleAutoFill}
                        disabled={fillingGap}
                        className="w-full bg-white/10 hover:bg-white/20 text-white text-sm font-medium py-2 rounded-lg backdrop-blur-sm transition-colors border border-white/20 flex items-center justify-center gap-2 no-print"
                    >
                        {fillingGap ? (
                            <>
                                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                Contacting...
                            </>
                        ) : "Auto-Fill with Waitlist"}
                    </button>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;