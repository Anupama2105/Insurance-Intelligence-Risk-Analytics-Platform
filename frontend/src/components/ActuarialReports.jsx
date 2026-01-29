import React from 'react';
import { Download, Activity, Filter, Calendar, FileText, ChevronRight, Info, ShieldCheck } from 'lucide-react';

const ActuarialReports = () => {
    // Verified static data - no external dependencies or state needed for this view
    const reports = [
        { name: 'Q4 Loss Ratio Analysis', date: 'Dec 30, 2025', type: 'PDF', size: '2.4 MB', tag: 'Financial' },
        { name: 'Underwriting Performance', date: 'Dec 28, 2025', type: 'Excel', size: '156 KB', tag: 'Ops' },
        { name: 'Churn Prediction Model Accuracy', date: 'Dec 25, 2025', type: 'PDF', size: '1.2 MB', tag: 'ML' },
        { name: 'Regional Premium Distribution', date: 'Dec 20, 2025', type: 'Excel', size: '420 KB', tag: 'Geo' },
        { name: 'Fraud Impact Assessment', date: 'Dec 15, 2025', type: 'PDF', size: '3.1 MB', tag: 'Risk' },
        { name: 'Annual Policy Retention', date: 'Dec 10, 2025', type: 'Excel', size: '890 KB', tag: 'Retention' },
    ];

    return (
        <div style={{ animation: 'fadeIn 0.5s ease-out' }} className="space-y-12">
            {/* Fail-Safe Status Indicator */}
            <div className="flex items-center gap-3 bg-emerald-50 text-emerald-700 p-4 rounded-3xl border border-emerald-100 text-[10px] font-black uppercase tracking-widest w-fit">
                <ShieldCheck size={16} />
                System Authentication & Rendering: OK
            </div>

            <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-slate-50 pb-10">
                <div className="max-w-2xl">
                    <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-3">Institutional Analytics</h2>
                    <p className="text-slate-500 text-lg font-medium leading-relaxed">Verified actuarial outputs, model integrity logs, and Q1 2026 forecast archives.</p>
                </div>
                <div className="flex bg-slate-50 p-1.5 rounded-[24px] border border-slate-200">
                    <button className="flex items-center gap-2 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest bg-white text-brand-600 shadow-sm border border-slate-100">
                        <Calendar size={14} />
                        <span>Period Filter</span>
                    </button>
                    <button className="flex items-center gap-2 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest text-slate-400 hover:text-slate-600 transition-colors">
                        <Activity size={14} />
                        <span>Sync Nodes</span>
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {reports.map((report, idx) => (
                    <div key={idx} className="bg-white border border-slate-100 p-8 rounded-[40px] group hover:border-brand-500 hover:shadow-2xl hover:shadow-slate-200/50 transition-all flex flex-col justify-between min-h-[420px]">
                        <div>
                            <div className="flex justify-between items-start mb-8">
                                <div className={`p-5 rounded-3xl ${report.type === 'PDF' ? 'bg-rose-50 text-rose-500 border border-rose-100' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'}`}>
                                    <FileText size={28} />
                                </div>
                                <span className="text-[10px] font-black uppercase text-slate-400 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100 italic">
                                    // {report.tag}
                                </span>
                            </div>

                            <h4 className="font-black text-2xl text-slate-900 mb-2 group-hover:text-brand-600 transition-colors leading-tight">{report.name}</h4>
                            <div className="flex items-center gap-3 text-[11px] font-bold text-slate-400 mb-8 uppercase tracking-widest">
                                <span className="flex items-center gap-1.5">
                                    <Calendar size={14} className="text-brand-500" />
                                    {report.date}
                                </span>
                                <span className="w-1 h-1 rounded-full bg-slate-300" />
                                <span>{report.size}</span>
                            </div>
                        </div>

                        <button className="w-full flex items-center justify-between bg-slate-50 hover:bg-brand-600 group/btn py-5 px-6 rounded-[24px] border border-slate-100 hover:border-brand-600 transition-all shadow-sm">
                            <span className="flex items-center gap-3 text-sm font-black text-slate-600 group-hover/btn:text-white transition-colors">
                                <Download size={20} />
                                Export as {report.type}
                            </span>
                            <ChevronRight size={20} className="text-slate-300 group-hover/btn:text-white transition-all transform group-hover/btn:translate-x-1" />
                        </button>
                    </div>
                ))}
            </div>

            <div className="p-10 bg-slate-900 rounded-[48px] text-white flex flex-col lg:flex-row items-center justify-between gap-10 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-brand-500 rounded-full blur-[120px]"></div>
                </div>

                <div className="flex items-center gap-8 relative z-10">
                    <div className="w-20 h-20 bg-white/10 backdrop-blur-2xl rounded-[32px] flex items-center justify-center border border-white/20 shadow-2xl">
                        <Info size={36} className="text-brand-400" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-black tracking-tight mb-2 text-white">Neural Methodology v2.8</h3>
                        <p className="text-slate-400 font-medium leading-relaxed max-w-sm">
                            Institutional knowledge base for actuarial guidelines and model variance reporting.
                        </p>
                    </div>
                </div>

                <button className="bg-white text-slate-900 px-10 py-5 rounded-[24px] font-black text-sm uppercase tracking-widest hover:bg-brand-400 hover:text-white transition-all relative z-10">
                    Open Archive
                </button>
            </div>
        </div>
    );
};

export default ActuarialReports;
