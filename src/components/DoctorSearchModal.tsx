import React, { useState } from 'react';
import { X, Search, Calendar, Star } from 'lucide-react';
import { Doctor } from '../types';

interface Props {
  isOpen: boolean;
  doctors: Doctor[];
  onClose: () => void;
  onSelectDoctor: (doctor: Doctor) => void;
}

export const DoctorSearchModal: React.FC<Props> = ({
  isOpen,
  doctors,
  onClose,
  onSelectDoctor,
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const filtered = doctors.filter((doc) => {
    const q = query.toLowerCase();
    return (
      doc.fullName.toLowerCase().includes(q) ||
      doc.position.toLowerCase().includes(q) ||
      doc.specialization.toLowerCase().includes(q)
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/60 backdrop-blur-xs p-4 pt-16 animate-fadeIn">
      <div className="bg-white rounded-xl shadow-2xl max-w-xl w-full p-6 relative border border-slate-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-lg font-bold text-[#0f172a] mb-4">
          Поиск врача в клинике
        </h3>

        {/* Search input */}
        <div className="relative flex items-center bg-[#f8fafc] rounded-xl border border-slate-200 focus-within:ring-2 focus-within:ring-[#2563eb]">
          <Search className="w-5 h-5 text-[#2563eb] absolute left-3.5" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Введите фамилию врача или специальность..."
            className="w-full pl-11 pr-4 py-3 bg-transparent text-[#0f172a] text-sm focus:outline-none"
          />
        </div>

        {/* Search Results */}
        <div className="mt-4 max-h-80 overflow-y-auto space-y-2 pr-1">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-slate-500 text-sm">
              По вашему запросу врачей не найдено
            </div>
          ) : (
            filtered.map((doc) => (
              <div
                key={doc.id}
                onClick={() => {
                  onSelectDoctor(doc);
                  onClose();
                }}
                className="flex items-center gap-3 p-3 hover:bg-[#dbeafe]/40 rounded-xl cursor-pointer transition-all border border-transparent hover:border-[#93c5fd]/50"
              >
                <img
                  src={doc.image}
                  alt={doc.fullName}
                  className="w-11 h-11 rounded-full object-cover shrink-0 border border-slate-200"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-[#0f172a] text-sm truncate">
                    {doc.fullName}
                  </h4>
                  <p className="text-xs text-slate-500 truncate">{doc.position}</p>
                </div>
                <div className="flex items-center gap-1 text-xs text-amber-500 font-bold shrink-0">
                  <Star className="w-3.5 h-3.5 fill-amber-500" />
                  <span>{doc.rating || 5.0}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
