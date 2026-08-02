import React from 'react';
import { X, Star, Calendar, Award, GraduationCap, CheckCircle2, DollarSign } from 'lucide-react';
import { Doctor } from '../types';

interface Props {
  doctor: Doctor | null;
  isOpen: boolean;
  onClose: () => void;
  onBook: (doctor: Doctor) => void;
}

export const DoctorDetailModal: React.FC<Props> = ({ doctor, isOpen, onClose, onBook }) => {
  if (!isOpen || !doctor) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-fadeIn overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto my-auto border border-slate-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-all z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Hero */}
        <div className="flex flex-col sm:flex-row gap-6 items-start pb-6 border-b border-slate-200">
          <img
            src={doctor.image}
            alt={doctor.fullName}
            className="w-28 h-28 sm:w-36 sm:h-36 rounded-xl object-cover shrink-0 border-2 border-[#2563eb] shadow-md"
          />

          <div className="flex flex-col gap-2">
            <span className="inline-block px-3 py-0.5 bg-[#dbeafe] text-[#1e40af] font-semibold text-xs rounded-full w-fit">
              {doctor.specialization}
            </span>

            <h3 className="text-xl sm:text-2xl font-bold text-[#0f172a] leading-snug">
              {doctor.fullName}
            </h3>

            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              {doctor.position}
            </p>

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 mt-1">
              <div className="flex items-center gap-1 text-amber-500 font-bold">
                <Star className="w-4 h-4 fill-amber-500" />
                <span>{doctor.rating}</span>
                <span className="text-slate-400 font-normal">({doctor.reviewsCount} отзывов)</span>
              </div>

              <div className="flex items-center gap-1 font-semibold text-[#0f172a]">
                <Award className="w-4 h-4 text-[#2563eb]" />
                <span>Стаж {doctor.experienceYears} лет</span>
              </div>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="py-5 flex flex-col gap-4 text-sm">
          {doctor.description && (
            <div>
              <h4 className="font-bold text-[#0f172a] text-sm mb-1.5">О специалисте</h4>
              <p className="text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200/80 text-xs sm:text-sm">
                {doctor.description}
              </p>
            </div>
          )}

          {doctor.education && doctor.education.length > 0 && (
            <div>
              <h4 className="font-bold text-[#0f172a] text-sm mb-2 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#2563eb]" />
                <span>Образование и квалификация</span>
              </h4>
              <ul className="space-y-2">
                {doctor.education.map((edu, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#2563eb] shrink-0 mt-0.5" />
                    <span>{edu}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="bg-[#f8fafc] p-3.5 rounded-xl flex items-center justify-between border border-slate-200">
              <span className="text-xs text-slate-500">Стоимость приема:</span>
              <span className="font-bold text-sm text-[#0f172a]">
                {doctor.price || '3 000 ₽'}
              </span>
            </div>

            <div className="bg-[#f8fafc] p-3.5 rounded-xl flex items-center justify-between border border-slate-200">
              <span className="text-xs text-slate-500">Дни приема:</span>
              <span className="font-bold text-xs text-[#2563eb]">
                {doctor.availableDays?.join(', ') || 'Пн, Ср, Пт'}
              </span>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => {
              onClose();
              onBook(doctor);
            }}
            className="flex-1 py-3 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold text-sm rounded-lg shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2 active:scale-98"
          >
            <Calendar className="w-4 h-4" />
            <span>Записаться к этому врачу</span>
          </button>
          
          <button
            onClick={onClose}
            className="px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-sm rounded-lg transition-all"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
};
