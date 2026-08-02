import React, { useState } from 'react';
import { X, Calendar, Clock, CheckCircle2, User } from 'lucide-react';
import { Doctor } from '../types';

interface Props {
  isOpen: boolean;
  doctor: Doctor | null;
  onClose: () => void;
}

export const AppointmentModal: React.FC<Props> = ({ isOpen, doctor, onClose }) => {
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('2026-08-03');
  const [timeSlot, setTimeSlot] = useState('10:00');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen || !doctor) return null;

  const timeSlots = ['09:00', '10:00', '11:30', '14:00', '15:30', '17:00', '18:30'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setPatientName('');
      setPhone('');
      onClose();
    }, 3500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-fadeIn">
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 sm:p-8 relative border-t-4 border-[#2563eb]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Doctor Banner */}
        <div className="flex items-center gap-4 p-3 bg-[#dbeafe]/50 rounded-xl mb-5 border border-[#93c5fd]/50">
          <img
            src={doctor.image}
            alt={doctor.fullName}
            className="w-14 h-14 rounded-full object-cover shrink-0 border-2 border-[#2563eb]"
          />
          <div>
            <span className="text-xs font-semibold text-[#1e40af] uppercase tracking-wider">
              {doctor.specialization}
            </span>
            <h4 className="font-bold text-[#0f172a] text-base leading-tight">
              {doctor.fullName}
            </h4>
            <p className="text-xs text-slate-500 line-clamp-1">{doctor.position}</p>
          </div>
        </div>

        {submitted ? (
          <div className="py-8 text-center flex flex-col items-center gap-3">
            <CheckCircle2 className="w-14 h-14 text-emerald-500 animate-bounce" />
            <h4 className="text-xl font-bold text-[#0f172a]">Вы записаны на прием!</h4>
            <p className="text-sm text-slate-600 max-w-xs">
              Ждем вас <strong>{date}</strong> в <strong>{timeSlot}</strong>. Наш администратор направил вам SMS с подтверждением.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                ФИО Пациента <span className="text-red-500">*</span>
              </label>
              <div className="relative flex items-center">
                <User className="w-4 h-4 text-slate-400 absolute left-3" />
                <input
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Введите ваше имя"
                  className="w-full pl-9 pr-3.5 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#2563eb] outline-none text-sm bg-[#f8fafc]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Контактный телефон <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+7 (999) 000-00-00"
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#2563eb] outline-none text-sm bg-[#f8fafc]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Дата приема
                </label>
                <div className="relative flex items-center">
                  <Calendar className="w-4 h-4 text-slate-400 absolute left-3" />
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-[#2563eb] outline-none bg-[#f8fafc]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Время приема
                </label>
                <div className="relative flex items-center">
                  <Clock className="w-4 h-4 text-slate-400 absolute left-3" />
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-[#2563eb] outline-none bg-[#f8fafc]"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="text-xs text-slate-600 flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-200/60">
              <span>Стоимость первичной консультации:</span>
              <span className="font-bold text-[#0f172a] text-sm">{doctor.price || '3 000 ₽'}</span>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold text-sm rounded-lg shadow-md shadow-blue-500/20 transition-all active:scale-98"
            >
              Подтвердить запись
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
