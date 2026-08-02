import React, { useState } from 'react';
import { X, PhoneCall, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencyModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setPhone('');
      setAddress('');
      onClose();
    }, 3500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-fadeIn">
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 sm:p-8 relative border-t-4 border-red-500">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0 border border-red-200">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#0f172a]">Срочный вызов врача</h3>
            <p className="text-xs text-red-600 font-semibold">Выезд бригады 24/7 в течение 25 минут</p>
          </div>
        </div>

        {submitted ? (
          <div className="py-8 text-center flex flex-col items-center gap-3">
            <CheckCircle2 className="w-14 h-14 text-emerald-500 animate-bounce" />
            <h4 className="text-xl font-bold text-[#0f172a]">Вызов принят!</h4>
            <p className="text-sm text-slate-600 max-w-xs">
              Бригада скорой врачебной помощи выехала по вашему адресу. Диспетчер свяжется с вами прямо сейчас.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                ФИО Пациента <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Иванов Иван Иванович"
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-red-500 outline-none text-sm bg-[#f8fafc]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Номер телефона для связи <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+7 (999) 000-00-00"
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-red-500 outline-none text-sm bg-[#f8fafc]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Адрес вызова (город, улица, дом, квартира)
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="г. Богучар, ул. Ленина, д. 10, кв. 5"
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-red-500 outline-none text-sm bg-[#f8fafc]"
              />
            </div>

            <div className="bg-amber-50 border border-amber-200/80 text-amber-900 text-xs p-3 rounded-lg">
              Экстренная консультация дежурного врача: <strong>8 (800) 123-45-67</strong>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-sm rounded-lg shadow-md shadow-red-500/20 transition-all flex items-center justify-center gap-2 active:scale-98"
            >
              <PhoneCall className="w-4 h-4 animate-pulse" />
              <span>Вызвать врачебную бригаду</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
