import React, { useState } from 'react';

const Switch = ({ checked, onChange, label }) => (
    <label className="flex items-center cursor-pointer group">
        <div className="relative">
            <input
                type="checkbox"
                className="sr-only"
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
            />
            <div className={`block w-12 h-6.5 rounded-full transition-colors ${checked ? 'bg-brand-600' : 'bg-slate-200'}`}></div>
            <div className={`absolute left-1 top-1 bg-white w-4.5 h-4.5 rounded-full transition-transform ${checked ? 'translate-x-5.5' : 'translate-x-0'} shadow-sm`}></div>
        </div>
        {label && <span className="ml-3 text-sm font-bold text-slate-600 group-hover:text-slate-800 transition-colors">{label}</span>}
    </label>
);

export default Switch;
