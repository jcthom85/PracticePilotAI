import React, { useState, useMemo } from 'react';
import { AppointmentSlot, GapMatch, NotifyFn } from '../types';
import { MOCK_SCHEDULE } from '../constants';
import { Wand2, User, Clock, Check, X, MessageSquare, Phone, DollarSign, TrendingUp } from 'lucide-react';

interface ScheduleViewProps {
    notify: NotifyFn;
}

const ScheduleView: React.FC<ScheduleViewProps> = ({ notify }) => {
    const [schedule] = useState<AppointmentSlot[]>(MOCK_SCHEDULE);
    const [activeGap, setActiveGap] = useState<AppointmentSlot | null>(null);

    const timeSlots = ['08:00', '09:00', '10:00', '11:00'];
    const providers = ['Dr. Smith', 'Hygiene 1'];

    // Calculate Financials
    const totalProduction = useMemo(() => schedule.reduce((acc, curr) => acc + curr.productionValue, 0), [schedule]);
    const dailyGoal = 2500;
    const progress = Math.min((totalProduction / dailyGoal) * 100, 100);
    const potentialLost = 1200; // Hardcoded estimate for gaps for demo purposes

    const handleSendText = (name: string) => {
        notify(`Priority SMS sent to ${name}. Waiting for reply...`, 'success');
        setActiveGap(null);
    };

    const handleCall = (name: string) => {
        notify(`Initiating call to ${name}...`, 'info');
    };

    const getStatusColor = (status?: string) => {
        switch(status) {
            case 'arrived': return 'bg-purple-100 border-purple-300 text-purple-700';
            case 'confirmed': return 'bg-emerald-100 border-emerald-300 text-emerald-700';
            case 'unconfirmed': return 'bg-amber-100 border-amber-300 text-amber-700';
            case 'checked-out': return 'bg-slate-100 border-slate-300 text-slate-500';
            default: return 'bg-blue-100 border-blue-300 text-blue-700';
        }
    };

    return (
        <div className="space-y-6 h-full flex flex-col relative">
            {/* Header with Production Stats - KEY SELLING POINT */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 no-print">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Scheduled Production</p>
                        <div className="flex items-baseline gap-2">
                             <h2 className="text-2xl font-bold text-slate-900">${totalProduction.toLocaleString()}</h2>
                             <span className="text-xs font-medium text-slate-400">/ ${dailyGoal.toLocaleString()}</span>
                        </div>
                    </div>
                    <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                        <DollarSign className="w-5 h-5" />
                    </div>
                </div>
                
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center">
                    <div className="flex justify-between items-center mb-2">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Daily Goal</p>
                        <span className="text-xs font-bold text-emerald-600">{Math.round(progress)}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                        <div 
                            className="bg-emerald-500 h-2 rounded-full transition-all duration-1000" 
                            style={{width: `${progress}%`}}
                        ></div>
                    </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                     <div>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Gap Opportunity</p>
                        <div className="flex items-baseline gap-2">
                             <h2 className="text-2xl font-bold text-rose-500">${potentialLost.toLocaleString()}</h2>
                             <span className="text-xs text-rose-400">At Risk</span>
                        </div>
                    </div>
                    <div className="h-10 w-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-600">
                        <TrendingUp className="w-5 h-5" />
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex-1 flex flex-col">
                <div className="grid grid-cols-8 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider sticky top-0 z-10 shadow-sm">
                    <div className="p-4 col-span-1 border-r border-slate-200">Time</div>
                    <div className="p-4 col-span-3 border-r border-slate-200 flex justify-between">
                        <span>Dr. Smith (Op 1)</span>
                        <span className="text-slate-400 font-normal">Provider Goal: $4,000</span>
                    </div>
                    <div className="p-4 col-span-3 border-r border-slate-200 flex justify-between">
                        <span>Hygiene 1 (Op 2)</span>
                        <span className="text-slate-400 font-normal">Provider Goal: $1,200</span>
                    </div>
                    <div className="p-4 col-span-1 text-center">Waitlist</div>
                </div>
                <div className="divide-y divide-slate-100 overflow-y-auto flex-1">
                    {timeSlots.map(time => {
                        const op1Slot = schedule.find(s => s.time === time && s.provider === 'Dr. Smith');
                        const op2Slot = schedule.find(s => s.time === time && s.provider === 'Hygiene 1');
                        
                        return (
                            <div key={time} className="grid grid-cols-8 hover:bg-slate-50 transition-colors min-h-[110px]">
                                <div className="p-4 col-span-1 text-sm font-medium text-slate-500 border-r border-slate-100">{time}</div>
                                
                                {/* Dr Smith Column */}
                                <div className="p-2 col-span-3 border-r border-slate-100 relative">
                                    {op1Slot && !op1Slot.isOpen ? (
                                        <div className={`h-full border-l-4 p-3 rounded-r-lg shadow-sm transition-all hover:shadow-md cursor-pointer ${getStatusColor(op1Slot.status)}`}>
                                            <div className="flex justify-between items-start">
                                                <p className="font-bold text-sm text-slate-900">{op1Slot.patientName}</p>
                                                <span className="text-xs font-bold text-slate-700 bg-white/50 px-1.5 py-0.5 rounded">${op1Slot.productionValue}</span>
                                            </div>
                                            <p className="text-xs opacity-80 mt-1 font-medium">{op1Slot.procedure}</p>
                                            <div className="flex items-center gap-2 mt-2">
                                                <span className={`text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-white/60 text-slate-700`}>{op1Slot.status}</span>
                                                <div className="flex items-center gap-1 text-[10px] opacity-60">
                                                    <Clock className="w-3 h-3" /> {op1Slot.length}m
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="h-full bg-slate-50/50 border-2 border-dashed border-slate-200 rounded-lg flex flex-col items-center justify-center text-slate-400 gap-1 group">
                                            <span className="text-xs font-medium">Empty Op</span>
                                        </div>
                                    )}
                                </div>

                                {/* Hygiene Column - The Money Column */}
                                <div className="p-2 col-span-3 border-r border-slate-100 relative">
                                    {op2Slot && !op2Slot.isOpen ? (
                                        <div className={`h-full border-l-4 p-3 rounded-r-lg shadow-sm transition-all hover:shadow-md ${getStatusColor(op2Slot.status)}`}>
                                            <div className="flex justify-between items-start">
                                                <p className="font-bold text-sm text-slate-900">{op2Slot.patientName}</p>
                                                <span className="text-xs font-bold text-slate-700 bg-white/50 px-1.5 py-0.5 rounded">${op2Slot.productionValue}</span>
                                            </div>
                                            <p className="text-xs opacity-80 mt-1 font-medium">{op2Slot.procedure}</p>
                                            <div className="flex items-center gap-2 mt-2">
                                                <span className={`text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-white/60 text-slate-700`}>{op2Slot.status}</span>
                                            </div>
                                        </div>
                                    ) : (
                                        // This is the "Irresistible" Feature
                                        <button 
                                            onClick={() => op2Slot?.gapMatches?.length ? setActiveGap(op2Slot) : null}
                                            className="w-full h-full bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-dashed border-emerald-200 rounded-lg flex flex-col items-center justify-center gap-2 group hover:shadow-md transition-all relative overflow-hidden"
                                        >
                                            {op2Slot?.gapMatches && op2Slot.gapMatches.length > 0 ? (
                                                <>
                                                    <div className="absolute top-2 right-2 flex h-2 w-2">
                                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                                    </div>
                                                    <Wand2 className="w-5 h-5 text-emerald-600 group-hover:scale-110 transition-transform" />
                                                    <div className="text-center">
                                                        <span className="text-sm font-bold text-emerald-800 block">Fill Gap</span>
                                                        <span className="text-xs text-emerald-600 font-medium bg-emerald-100 px-2 py-0.5 rounded-full mt-1 inline-block">Est. +$165</span>
                                                    </div>
                                                </>
                                            ) : (
                                                <span className="text-xs text-slate-400">Open Slot</span>
                                            )}
                                        </button>
                                    )}
                                </div>
                                
                                <div className="p-4 col-span-1 flex items-center justify-center">
                                    <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 text-slate-400 flex items-center justify-center text-xs font-medium hover:bg-slate-200 cursor-pointer">
                                        +3
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Smart Fill Overlay */}
            {activeGap && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm no-print">
                    <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
                        <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-teal-600 to-teal-500 text-white flex justify-between items-start">
                            <div>
                                <h2 className="text-xl font-bold flex items-center gap-2">
                                    <Wand2 className="w-5 h-5" /> Smart Fill
                                </h2>
                                <p className="text-teal-100 text-sm mt-1">
                                    Filling Hygiene Gap: <strong>{activeGap.time} (60 mins)</strong>
                                </p>
                            </div>
                            <button onClick={() => setActiveGap(null)} className="text-teal-100 hover:text-white p-1 hover:bg-white/10 rounded-lg">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        
                        <div className="p-6 bg-slate-50 border-b border-slate-200">
                            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Highest Value Opportunities</h3>
                            <div className="space-y-3">
                                {activeGap.gapMatches?.map((match, idx) => (
                                    <div key={idx} className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm hover:border-teal-400 hover:shadow-md transition-all group cursor-pointer border-l-4 hover:border-l-teal-500 border-l-transparent">
                                        <div className="flex justify-between items-start">
                                            <div className="flex gap-4">
                                                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500">
                                                    {match.patient.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-slate-900 flex items-center gap-2">
                                                        {match.patient.name}
                                                        <span className="bg-emerald-100 text-emerald-700 text-[10px] px-1.5 py-0.5 rounded-full border border-emerald-200 font-bold">
                                                            ${match.patient.estValue} Value
                                                        </span>
                                                    </h4>
                                                    <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                                                        <span className="bg-red-50 text-red-600 px-1.5 py-0.5 rounded border border-red-100">{match.patient.status}</span>
                                                        <span>• Last Visit: {match.patient.lastVisit}</span>
                                                    </div>
                                                    <p className="text-sm text-teal-700 mt-2 font-medium flex items-center gap-1.5">
                                                        <Wand2 className="w-3 h-3" />
                                                        {match.matchReason}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-2xl font-bold text-teal-600">{match.confidence}%</div>
                                                <div className="text-[10px] text-slate-400 uppercase font-bold">Match Score</div>
                                            </div>
                                        </div>
                                        
                                        <div className="mt-4 pt-4 border-t border-slate-100 flex gap-3">
                                            <button 
                                                onClick={() => handleSendText(match.patient.name)}
                                                className="flex-1 bg-teal-600 hover:bg-teal-700 text-white py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 shadow-sm shadow-teal-200 transition-colors"
                                            >
                                                <MessageSquare className="w-4 h-4" />
                                                Auto-Text
                                            </button>
                                            <button 
                                                onClick={() => handleCall(match.patient.name)}
                                                className="px-4 py-2 border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-600 text-sm font-medium transition-colors flex items-center gap-2"
                                            >
                                                <Phone className="w-4 h-4" /> Call
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        
                        <div className="p-4 bg-white text-center">
                            <button className="text-sm text-slate-500 hover:text-slate-800 font-medium">
                                View Full Waitlist (18 Patients)
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ScheduleView;