import React from 'react';
import { Doctor } from '../types';
import { Star, Calendar, Award } from 'lucide-react';

interface DoctorCardProps {
  doctor: Doctor;
  onBookAppointment: (doctor: Doctor) => void;
  onViewDetails: (doctor: Doctor) => void;
}

export const DoctorCard: React.FC<DoctorCardProps> = ({
  doctor,
  onBookAppointment,
  onViewDetails,
}) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-lg hover:border-slate-300 transition-all duration-300 flex flex-col group h-full">
      {/* Photo Container */}
      <div
        onClick={() => onViewDetails(doctor)}
        className="relative aspect-square sm:aspect-[4/3] w-full bg-slate-100 overflow-hidden cursor-pointer"
      >
        <img
          src={doctor.image}
          alt={doctor.fullName}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Rating Badge */}
        {doctor.rating && (
          <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full flex items-center gap-1 shadow-xs border border-slate-200">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span className="text-xs font-bold text-[#0f172a]">{doctor.rating}</span>
            <span className="text-[10px] text-slate-500">({doctor.reviewsCount})</span>
          </div>
        )}

        {/* Experience badge */}
        <div className="absolute bottom-3 right-3 bg-[#0f172a]/90 text-white backdrop-blur-xs px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 shadow-xs">
          <Award className="w-3.5 h-3.5 text-[#2563eb]" />
          <span>Стаж {doctor.experienceYears} лет</span>
        </div>
      </div>

      {/* Doctor Info Box */}
      <div className="p-5 bg-white flex-1 flex flex-col justify-between gap-4 border-t border-slate-100">
        <div>
          <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#dbeafe] text-[#1e40af] mb-2">
            {doctor.specialization}
          </span>
          <h3
            onClick={() => onViewDetails(doctor)}
            className="text-base font-extrabold text-[#0f172a] group-hover:text-[#2563eb] transition-colors cursor-pointer leading-snug line-clamp-2"
          >
            {doctor.fullName}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 line-clamp-2">
            {doctor.position}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2 pt-3 border-t border-slate-100">
          <button
            onClick={() => onBookAppointment(doctor)}
            className="w-full py-2.5 px-3 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold text-sm rounded-lg flex items-center justify-center gap-2 shadow-sm shadow-blue-500/20 transition-all active:scale-98"
          >
            <Calendar className="w-4 h-4" />
            <span>Записаться на прием</span>
          </button>
          
          <button
            onClick={() => onViewDetails(doctor)}
            className="w-full py-2 px-3 bg-slate-50 hover:bg-slate-100 text-slate-700 font-medium text-xs sm:text-sm rounded-lg border border-slate-200 transition-all"
          >
            Подробнее о враче
          </button>
        </div>
      </div>
    </div>
  );
};
