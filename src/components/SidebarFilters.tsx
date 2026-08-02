import React, { useState } from 'react';
import { User, Phone, CheckCircle2, ShieldCheck } from 'lucide-react';
import { ConsultationForm } from '../types';

interface SidebarFiltersProps {
  selectedSpecialty: string;
  onSelectSpecialty: (specialty: string) => void;
  onSubmitConsultation: (form: ConsultationForm) => void;
}

export const SidebarFilters: React.FC<SidebarFiltersProps> = ({
  selectedSpecialty,
  onSelectSpecialty,
  onSubmitConsultation,
}) => {
  const [form, setForm] = useState<ConsultationForm>({
    name: '',
    phone: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const specialties = [
    'Все врачи',
    'Хирургия',
    'Психология',
    'Кардиология',
    'Наркология',
    'Неврология',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Заполните все поля формы');
      return;
    }
    setError('');
    onSubmitConsultation(form);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', phone: '' });
    }, 4000);
  };

  return (
    <aside className="w-full lg:w-[340px] shrink-0 flex flex-col gap-6">
      {/* Specialization Filter Card */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs">
        <h3 className="text-lg font-bold text-[#0f172a] mb-2.5">
          Специализация
        </h3>

        {/* Horizontal Divider */}
        <div className="w-full h-[1px] bg-slate-200 mb-3" />

        {/* Specialties List */}
        <div className="flex flex-col gap-1.5">
          {specialties.map((spec) => {
            const isSelected = selectedSpecialty === spec;
            return (
              <button
                key={spec}
                onClick={() => onSelectSpecialty(spec)}
                className={`group flex items-center gap-3 w-full py-2 px-3 rounded-lg text-left transition-all text-sm ${
                  isSelected
                    ? 'bg-[#dbeafe] text-[#1e40af] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-[#2563eb]'
                }`}
              >
                {/* Bullet Radio Dot */}
                <div className="relative w-4 h-4 flex items-center justify-center shrink-0">
                  <div
                    className={`w-3.5 h-3.5 rounded-full border-2 transition-all flex items-center justify-center ${
                      isSelected
                        ? 'border-[#2563eb] bg-[#2563eb]'
                        : 'border-slate-300 bg-transparent group-hover:border-[#2563eb]'
                    }`}
                  >
                    {isSelected && (
                      <div className="w-1.5 h-1.5 bg-white rounded-full" />
                    )}
                  </div>
                </div>

                <span>{spec}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Free Consultation Form Box */}
      <div className="bg-[#0f172a] text-white rounded-xl p-6 shadow-md flex flex-col gap-4 border border-slate-800">
        <div>
          <h4 className="text-lg font-bold text-center leading-snug">
            Получите консультацию бесплатно
          </h4>
          <p className="text-xs text-center text-slate-300 mt-1.5">
            Оставьте заявку, и наш врач свяжется с вами в течение 5 минут
          </p>
        </div>

        {submitted ? (
          <div className="bg-[#2563eb]/20 border border-[#2563eb] p-4 rounded-lg text-center flex flex-col items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-8 h-8 text-emerald-400" />
            <h5 className="font-bold text-sm text-white">Заявка успешно отправлена!</h5>
            <p className="text-xs text-slate-300">
              Наш специалист перезвонит вам.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            {error && (
              <div className="text-xs text-red-300 bg-red-900/40 p-2 rounded text-center">
                {error}
              </div>
            )}

            {/* Name Input */}
            <div className="relative flex items-center bg-slate-800/80 focus-within:bg-slate-800 focus-within:ring-2 focus-within:ring-[#2563eb] rounded-lg transition-all border border-slate-700">
              <div className="pl-3 text-slate-400">
                <User className="w-4 h-4 text-[#2563eb]" />
              </div>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Ваше имя"
                className="w-full py-2.5 pl-2.5 pr-3 bg-transparent text-white placeholder-slate-400 text-sm focus:outline-none"
              />
            </div>

            {/* Phone Input */}
            <div className="relative flex items-center bg-slate-800/80 focus-within:bg-slate-800 focus-within:ring-2 focus-within:ring-[#2563eb] rounded-lg transition-all border border-slate-700">
              <div className="pl-3 text-slate-400">
                <Phone className="w-4 h-4 text-[#2563eb]" />
              </div>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Телефон"
                className="w-full py-2.5 pl-2.5 pr-3 bg-transparent text-white placeholder-slate-400 text-sm focus:outline-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-2.5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold text-sm rounded-lg transition-all shadow-md shadow-blue-500/20 active:scale-98 mt-1"
            >
              Оставить заявку
            </button>

            {/* Privacy note */}
            <p className="text-[11px] text-center text-slate-400 leading-tight flex items-center justify-center gap-1 mt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2563eb] shrink-0" />
              Согласен на обработку персональных данных
            </p>
          </form>
        )}
      </div>
    </aside>
  );
};
