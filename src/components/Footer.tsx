import React, { useState } from 'react';
import { MapPin, Mail, Phone, Plus, User, CheckCircle2, ShieldCheck, Bot } from 'lucide-react';
import { ConsultationForm } from '../types';

interface FooterProps {
  onSelectCategory: (cat: string) => void;
  onSubmitConsultation: (form: ConsultationForm) => void;
  onOpenAiConsultant: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onSubmitConsultation,
  onOpenAiConsultant,
}) => {
  const [form, setForm] = useState<ConsultationForm>({ name: '', phone: '' });
  const [submitted, setSubmitted] = useState(false);

  const links = [
    { title: 'Наркомания', hasPlus: true },
    { title: 'Алкоголизм', hasPlus: true },
    { title: 'Реабилитация', hasPlus: true },
    { title: 'Кодирование', hasPlus: true },
    { title: 'Цены', hasPlus: false },
    { title: 'О клинике', hasPlus: true },
    { title: 'Контакты', hasPlus: false },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    onSubmitConsultation(form);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', phone: '' });
    }, 4000);
  };

  return (
    <footer className="w-full bg-[#0f172a] text-white pt-12 pb-8 border-t border-slate-800">
      <div className="max-w-[1792px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Brand & Contacts */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2563eb] flex items-center justify-center shrink-0 shadow-md shadow-blue-500/20">
              <span className="font-extrabold text-lg text-white">К+</span>
            </div>
            <span className="font-extrabold text-2xl tracking-tight">
              KLINIKA <span className="text-[#2563eb]">+</span>
            </span>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-2.5 text-sm text-slate-300">
            <a
              href="tel:88001234567"
              className="font-extrabold text-2xl text-white hover:text-[#2563eb] transition-colors"
            >
              8 (800) 123-45-67
            </a>

            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#2563eb] shrink-0 mt-0.5" />
              <span>г. Богучар, ул. Мжд Киевское 17-й км</span>
            </div>

            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#2563eb] shrink-0" />
              <a href="mailto:example@example.ru" className="hover:underline">
                example@example.ru
              </a>
            </div>
          </div>

          {/* Social media buttons */}
          <div className="flex items-center gap-2.5 pt-1">
            <a
              href="https://vk.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-[#2563eb] text-white flex items-center justify-center transition-all text-xs font-semibold border border-slate-700"
            >
              VK
            </a>
            <a
              href="https://t.me"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-[#2563eb] text-white flex items-center justify-center transition-all text-xs font-semibold border border-slate-700"
            >
              TG
            </a>
            <button
              onClick={onOpenAiConsultant}
              className="px-3.5 py-2 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-blue-500/20 transition-all"
            >
              <Bot className="w-4 h-4" />
              <span>ИИ Ассистент</span>
            </button>
          </div>
        </div>

        {/* Middle Column: Free Consultation Form Card */}
        <div className="lg:col-span-5 bg-slate-800/90 p-6 sm:p-7 rounded-xl shadow-lg text-white border border-slate-700">
          <h4 className="text-lg font-bold text-center">
            Получите консультацию специалиста бесплатно
          </h4>
          <p className="text-xs text-center text-slate-300 mt-1.5">
            Не нашли категорию или остались вопросы? Оставьте заявку и мы поможем вам
          </p>

          {submitted ? (
            <div className="bg-[#2563eb]/20 border border-[#2563eb] p-4 rounded-lg text-center mt-4 flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span className="font-semibold text-sm">Заявка принята! Мы скоро перезвоним.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative flex items-center bg-slate-900/80 rounded-lg px-3 py-2.5 border border-slate-700 focus-within:ring-2 focus-within:ring-[#2563eb]">
                  <User className="w-4 h-4 text-[#2563eb] mr-2 shrink-0" />
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Ваше имя"
                    className="w-full bg-transparent text-white placeholder-slate-400 text-sm focus:outline-none"
                  />
                </div>
                <div className="relative flex items-center bg-slate-900/80 rounded-lg px-3 py-2.5 border border-slate-700 focus-within:ring-2 focus-within:ring-[#2563eb]">
                  <Phone className="w-4 h-4 text-[#2563eb] mr-2 shrink-0" />
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="Телефон"
                    className="w-full bg-transparent text-white placeholder-slate-400 text-sm focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold text-sm rounded-lg transition-all shadow-md shadow-blue-500/20 active:scale-98"
              >
                Оставить заявку
              </button>

              <p className="text-[11px] text-center text-slate-400 mt-0.5">
                Нажимая кнопку “Отправить заявку”, вы даете согласие на обработку персональных данных
              </p>
            </form>
          )}
        </div>

        {/* Right Column: Useful Links */}
        <div className="lg:col-span-3 flex flex-col gap-3">
          <h4 className="text-base font-bold text-white">
            Полезные ссылки
          </h4>

          <ul className="flex flex-col gap-2 text-sm text-slate-300">
            {links.map((link) => (
              <li key={link.title}>
                <button
                  onClick={() => onSelectCategory(link.title)}
                  className="flex items-center gap-2 hover:text-[#2563eb] transition-colors text-left"
                >
                  <span>{link.title}</span>
                  {link.hasPlus && <Plus className="w-3.5 h-3.5 text-[#2563eb]" />}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer Bottom copyright bar */}
      <div className="max-w-[1792px] mx-auto px-4 sm:px-8 mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
        <div>© 2026 Медицинская клиника. Все права защищены.</div>
        <div className="flex gap-4">
          <a href="#" className="hover:underline">Политика конфиденциальности</a>
          <a href="#" className="hover:underline">Пользовательское соглашение</a>
          <a href="#" className="hover:underline">Лицензия № Л041-01126-77/00341829</a>
        </div>
      </div>
    </footer>
  );
};
