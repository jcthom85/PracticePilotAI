import React, { useState } from 'react';
import { Patient, NotifyFn } from '../types';
import { MOCK_PATIENTS } from '../constants';
import { generateRecallMessage } from '../services/geminiService';
import { MessageSquare, Send, Mail, RefreshCw, X, Loader2, Edit2, DollarSign, Filter } from 'lucide-react';

interface RecallViewProps {
  notify: NotifyFn;
}

const RecallView: React.FC<RecallViewProps> = ({ notify }) => {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [generatedMessage, setGeneratedMessage] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [messageType, setMessageType] = useState<'sms' | 'email'>('sms');
  const [sortBy, setSortBy] = useState<'value' | 'date'>('value');

  const sortedPatients = [...MOCK_PATIENTS].sort((a, b) => {
      if (sortBy === 'value') {
          return (b.estValue || 0) - (a.estValue || 0);
      }
      return 0; // Default order
  });

  const handleGenerate = async (patient: Patient, type: 'sms' | 'email') => {
    setSelectedPatient(patient);
    setMessageType(type);
    setIsGenerating(true);
    setGeneratedMessage('');
    
    // Call Gemini Service
    const msg = await generateRecallMessage(patient, type);
    setGeneratedMessage(msg);
    setIsGenerating(false);
  };

  const closeOverlay = () => {
    setSelectedPatient(null);
    setGeneratedMessage('');
  };

  const handleSend = () => {
      notify(`${messageType === 'sms' ? 'SMS' : 'Email'} successfully queued for ${selectedPatient?.name}`, 'success');
      closeOverlay();
  };

  const handleEdit = () => {
      notify("Manual edit mode enabled.", "info");
  };

  return (
    <div className="space-y-6 relative h-full">
      <div className="flex justify-between items-center no-print">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Recall Center</h1>
          <p className="text-slate-500">Prioritize patients by treatment value</p>
        </div>
        <div className="flex gap-2 items-center">
            <div className="flex bg-white border border-slate-200 rounded-lg p-1">
                <button 
                    onClick={() => setSortBy('value')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-1 ${sortBy === 'value' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-500 hover:bg-slate-50'}`}
                >
                    <DollarSign className="w-3 h-3" /> High Value
                </button>
                <button 
                    onClick={() => setSortBy('date')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-1 ${sortBy === 'date' ? 'bg-blue-50 text-blue-700' : 'text-slate-500 hover:bg-slate-50'}`}
                >
                    <Filter className="w-3 h-3" /> Oldest
                </button>
            </div>
            <span className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-sm font-medium border border-teal-100 ml-2">
                Auto-Pilot: Active
            </span>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-900">Patient</th>
              <th className="px-6 py-4 font-semibold text-slate-900">Status</th>
              <th className="px-6 py-4 font-semibold text-slate-900">Treatment Due</th>
              <th className="px-6 py-4 font-semibold text-slate-900">Est. Value</th>
              <th className="px-6 py-4 font-semibold text-slate-900 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sortedPatients.map((patient) => (
              <tr key={patient.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-medium text-slate-900">{patient.name}</div>
                  <div className="text-xs text-slate-500">{patient.insurance}</div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                    ${patient.status === 'overdue' ? 'bg-amber-100 text-amber-800' :
                      patient.status === 'urgent' ? 'bg-rose-100 text-rose-800' :
                      patient.status === 'risk' ? 'bg-orange-100 text-orange-800' :
                      'bg-slate-100 text-slate-800'
                    }`}>
                    {patient.status.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4">{patient.treatmentType}</td>
                <td className="px-6 py-4 font-bold text-slate-700">
                    ${patient.estValue}
                </td>
                <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                        <button 
                            onClick={() => handleGenerate(patient, 'sms')}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Draft SMS">
                            <MessageSquare className="w-4 h-4" />
                        </button>
                        <button 
                            onClick={() => handleGenerate(patient, 'email')}
                            className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors" title="Draft Email">
                            <Mail className="w-4 h-4" />
                        </button>
                    </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* AI Message Overlay */}
      {selectedPatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm no-print">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in slide-in-from-bottom-5 duration-200">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-teal-400 to-blue-500 flex items-center justify-center">
                        <RefreshCw className={`w-4 h-4 text-white ${isGenerating ? 'animate-spin' : ''}`} />
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-900">AI Draft: {messageType === 'sms' ? 'SMS' : 'Email'}</h3>
                        <p className="text-xs text-slate-500">Target: {selectedPatient.name}</p>
                    </div>
                </div>
                <button onClick={closeOverlay} className="text-slate-400 hover:text-slate-600">
                    <X className="w-5 h-5" />
                </button>
            </div>
            
            <div className="p-6 flex-1 overflow-y-auto">
                {isGenerating ? (
                    <div className="h-40 flex flex-col items-center justify-center text-slate-500 gap-3">
                        <Loader2 className="w-8 h-8 animate-spin text-teal-500" />
                        <p className="text-sm">Analyzing patient history & drafting message...</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-sm leading-relaxed text-slate-700 whitespace-pre-wrap outline-none focus:ring-2 focus:ring-teal-500" contentEditable suppressContentEditableWarning>
                            {generatedMessage}
                        </div>
                        
                        <div className="bg-blue-50 p-3 rounded-lg flex gap-3 items-start">
                             <div className="mt-0.5 text-blue-600"><MessageSquare className="w-4 h-4"/></div>
                             <div>
                                 <p className="text-xs font-bold text-blue-900">Strategy:</p>
                                 <p className="text-xs text-blue-700 mt-1">
                                     This draft emphasizes the specific treatment ({selectedPatient.treatmentType}) and urgency, aiming to capture the ${selectedPatient.estValue} production opportunity.
                                 </p>
                             </div>
                        </div>
                    </div>
                )}
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
                <button 
                    onClick={handleEdit}
                    className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 flex items-center gap-2"
                >
                    <Edit2 className="w-3 h-3" /> Edit
                </button>
                <button 
                    onClick={handleSend}
                    disabled={isGenerating}
                    className="px-6 py-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold rounded-lg flex items-center gap-2 disabled:opacity-50 transition-colors">
                    <Send className="w-4 h-4" />
                    Send Now
                </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecallView;