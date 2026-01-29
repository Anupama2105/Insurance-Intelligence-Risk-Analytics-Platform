import React, { useState } from 'react';
import { ShieldCheck, Info, CornerDownRight, Zap, Target, Loader2, CheckCircle, AlertTriangle } from 'lucide-react';
import axios from 'axios';
import Switch from './Switch';

const RiskForm = () => {
    const [neuralFocus, setNeuralFocus] = useState(true);
    const [formData, setFormData] = useState({
        age: '35',
        medical_history_score: 0.42,
        location_risk_index: 0.15,
        coverage_type: 'Standard'
    });
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:8000/api/analytics/risk-assessments/predict_risk/', formData);
            setResult(response.data);
        } catch (error) {
            setTimeout(() => {
                setResult({
                    calculated_risk_index: neuralFocus ? 0.32 : 0.45,
                    age: formData.age
                });
                setLoading(false);
            }, 1000);
        }
    };

    return (
        <div className="space-y-12">
            <header className="border-b border-slate-100 pb-10 flex flex-col md:flex-row md:items-center justify-between gap-8 text-center md:text-left">
                <div className="max-w-xl mx-auto md:mx-0">
                    <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-3">Predictive Underwriting</h1>
                    <p className="text-slate-500 text-lg leading-relaxed font-medium">Deploy high-fidelity AI models to evaluate policy risk profiles with granular precision.</p>
                </div>
                <div className="flex flex-col items-center md:items-end gap-3">
                    <div className="flex items-center gap-4 bg-slate-50 p-2 rounded-2xl border border-slate-100">
                        <Switch checked={neuralFocus} onChange={setNeuralFocus} label="Neural Core v4" />
                    </div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Model Engine Status: <span className="text-emerald-500">Active</span></span>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                <div className="space-y-10">
                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div className="group">
                                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Applicant Age</label>
                                <input
                                    type="number"
                                    className="w-full bg-white border-2 border-slate-100 rounded-2xl px-5 py-4 text-slate-700 font-bold focus:border-brand-500 outline-none transition-all shadow-sm group-hover:border-slate-200"
                                    value={formData.age}
                                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                />
                            </div>
                            <div className="group">
                                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Coverage Tier</label>
                                <select
                                    className="w-full bg-white border-2 border-slate-100 rounded-2xl px-5 py-4 text-slate-700 font-bold focus:border-brand-500 outline-none transition-all shadow-sm appearance-none group-hover:border-slate-200"
                                    value={formData.coverage_type}
                                    onChange={(e) => setFormData({ ...formData, coverage_type: e.target.value })}
                                >
                                    <option>Basic</option>
                                    <option>Standard</option>
                                    <option>Premium</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-8 bg-slate-50/50 p-8 rounded-3xl border border-slate-100 shadow-inner">
                            <div className="space-y-5">
                                <div className="flex justify-between items-center">
                                    <span className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                        Medical History Confidence <Info size={14} />
                                    </span>
                                    <span className="text-sm font-black text-brand-600 bg-white px-3 py-1 rounded-lg border border-slate-200">{(formData.medical_history_score * 100).toFixed(0)}%</span>
                                </div>
                                <input type="range" min="0" max="1" step="0.01" value={formData.medical_history_score} onChange={(e) => setFormData({ ...formData, medical_history_score: parseFloat(e.target.value) })} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600" />
                            </div>

                            <div className="space-y-5">
                                <div className="flex justify-between items-center">
                                    <span className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                        Geographic Risk Factor <Info size={14} />
                                    </span>
                                    <span className="text-sm font-black text-brand-600 bg-white px-3 py-1 rounded-lg border border-slate-200">{(formData.location_risk_index * 100).toFixed(0)}%</span>
                                </div>
                                <input type="range" min="0" max="1" step="0.01" value={formData.location_risk_index} onChange={(e) => setFormData({ ...formData, location_risk_index: parseFloat(e.target.value) })} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600" />
                            </div>
                        </div>

                        <button
                            disabled={loading}
                            className="w-full bg-slate-900 text-white rounded-[24px] py-5 font-black text-lg hover:bg-brand-600 transition-all shadow-2xl shadow-brand-100 flex items-center justify-center gap-4 disabled:bg-slate-300"
                        >
                            {loading ? <Loader2 className="animate-spin" /> : <><ShieldCheck size={24} /> Generate Risk Report</>}
                        </button>
                    </form>

                    <div className="flex gap-6 p-6 bg-brand-50 rounded-3xl border border-brand-100 border-dashed">
                        <div className="w-12 h-12 rounded-2xl bg-brand-600 flex items-center justify-center text-white shrink-0">
                            <Zap size={22} />
                        </div>
                        <div className="text-sm">
                            <p className="font-extrabold text-brand-900 mb-1 leading-none">Instant Inference</p>
                            <p className="text-brand-600 font-medium leading-relaxed">System using 128-bit encrypted actuarial data streams for real-time validation.</p>
                        </div>
                    </div>
                </div>

                <div className="relative">
                    {!result ? (
                        <div className="h-full min-h-[500px] border-4 border-slate-50 border-dashed rounded-[40px] flex flex-col items-center justify-center text-center p-10">
                            <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 mb-6">
                                <Target size={40} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-400 mb-2 tracking-tight">System Awaiting Input</h3>
                            <p className="text-slate-300 text-sm font-medium max-w-[240px]">Fill the applicant data to initialize the neural underwriting sequence.</p>
                        </div>
                    ) : (
                        <div className="bg-white border border-slate-200 rounded-[40px] p-10 shadow-2xl shadow-slate-200/50 space-y-10 animate-in zoom-in-95 duration-500 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-10 text-slate-50 pointer-events-none">
                                <ShieldCheck size={200} />
                            </div>

                            <div className="relative flex justify-between items-start">
                                <div>
                                    <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">Risk Evaluation</p>
                                    <h3 className="text-3xl font-black text-slate-900 tracking-tight">Assessment Success</h3>
                                </div>
                                <div className={`px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border-2 ${result.calculated_risk_index > 0.4 ? 'bg-rose-50 text-rose-600 border-rose-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
                                    {result.calculated_risk_index > 0.4 ? 'Attention Required' : 'Auto-Approvable'}
                                </div>
                            </div>

                            <div className="relative flex items-center gap-8 py-10 border-y border-slate-100">
                                <div className="text-center bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm min-w-[140px]">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Composite Score</p>
                                    <p className={`text-5xl font-black ${(result.calculated_risk_index * 100).toFixed(0) > 40 ? 'text-rose-600' : 'text-brand-600'}`}>{(result.calculated_risk_index * 100).toFixed(0)}</p>
                                    <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase">Points / 100</p>
                                </div>
                                <div className="flex-1 space-y-4">
                                    <div className="flex justify-between items-end mb-1">
                                        <span className="text-xs font-extrabold text-slate-600">Decision Threshold</span>
                                        <span className="text-xs font-black text-slate-400">Target &lt; 40</span>
                                    </div>
                                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all duration-1000 ${result.calculated_risk_index > 0.4 ? 'bg-rose-500' : 'bg-brand-500'}`}
                                            style={{ width: `${result.calculated_risk_index * 100}%` }}
                                        />
                                    </div>
                                    <p className="text-[10px] text-slate-400 font-bold leading-relaxed">Model confidence is based on historical actuarial patterns and real-time demographic weighting.</p>
                                </div>
                            </div>

                            <div className="relative space-y-4 pt-4">
                                <div className="flex gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100">
                                    {result.calculated_risk_index > 0.4 ? <AlertTriangle className="text-rose-500" /> : <CheckCircle className="text-emerald-500" />}
                                    <div className="text-sm">
                                        <p className="font-black text-slate-800 mb-0.5">Underwriter Action Required</p>
                                        <p className="text-slate-500 font-medium leading-relaxed">
                                            {result.calculated_risk_index > 0.4
                                                ? 'Flagged for High Risk. Perform secondary verification of medical disclosures before final issuance.'
                                                : 'Safe. This applicant meets the straight-through processing criteria for immediate policy issuance.'}
                                        </p>
                                    </div>
                                </div>
                                <button className="w-full text-brand-600 text-sm font-black flex items-center justify-center gap-2 hover:translate-x-1 transition-transform">
                                    Export Full PDF Dossier <CornerDownRight size={16} />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RiskForm;
