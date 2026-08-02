import React, { useState } from 'react';
import { Search, Phone, MapPin, Plus, Menu, X, Bot } from 'lucide-react';

interface HeaderProps {
  onEmergencyCall: () => void;
  onSearchOpen: () => void;
  onOpenAiConsultant: () => void;
  activeNav: string;
  setActiveNav: (nav: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onEmergencyCall,
  onSearchOpen,
  onOpenAiConsultant,
  activeNav,
  setActiveNav,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Наркомания', hasPlus: true },
    { name: 'Алкоголизм', hasPlus: true },
    { name: 'Реабилитация', hasPlus: true },
    { name: 'Кодирование', hasPlus: true },
    { name: 'Цены', hasPlus: false },
    { name: 'О клинике', hasPlus: true },
    { name: 'Контакты', hasPlus: false },
  ];

  return (
    <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-40 shadow-2xs">
      {/* Top Header Row */}
      <div className="max-w-[1792px] mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Left: Brand Logo & Social Icons */}
        <div className="flex items-center gap-4 sm:gap-7">
          {/* Logo Badge */}
          <div className="flex items-center gap-3">
            <div className="bg-[#dbeafe] px-3.5 py-2 rounded-xl flex items-center gap-2 border border-[#93c5fd]/60">
              <div className="relative w-7 h-7 flex items-center justify-center">
                <svg
                  width="28"
                  height="32"
                  viewBox="0 0 40 55"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full text-[#2563eb]"
                >
                  <path
                    d="M19.9355 1.46875C21.4717 7.74312 26.1222 13.3894 30.4766 18.6826C32.8384 21.5536 35.1159 24.3224 36.8047 27.0547C38.4935 29.7871 39.5732 32.4518 39.5732 35.1104C39.5732 45.8711 30.702 54.5996 19.9355 54.5996C9.16914 54.5996 0.297852 45.8711 0.297852 35.1104C0.297872 32.4518 1.3776 29.7871 3.06641 27.0547C4.75518 24.3224 7.03265 21.5536 9.39453 18.6826C13.7489 13.3894 18.3993 7.74313 19.9355 1.46875Z"
                    fill="#2563eb"
                  />
                </svg>
              </div>
              <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-[#0f172a]">
                KLINIKA <span className="font-light text-[#2563eb]">+</span>
              </span>
            </div>
          </div>

          {/* Social Icons */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              onClick={onOpenAiConsultant}
              title="ИИ Ассистент клиники"
              className="w-9 h-9 rounded-full bg-[#2563eb] text-white flex items-center justify-center hover:bg-[#1d4ed8] transition-all shadow-md shadow-blue-500/20"
            >
              <Bot className="w-4 h-4" />
            </button>
            <a
              href="https://vk.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#2563eb] flex items-center justify-center transition-all font-semibold text-xs"
            >
              VK
            </a>
            <a
              href="https://ok.ru"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#2563eb] flex items-center justify-center transition-all font-bold text-xs"
            >
              ОК
            </a>
            <a
              href="https://t.me"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#2563eb] flex items-center justify-center transition-all font-semibold text-xs"
            >
              TG
            </a>
          </div>
        </div>

        {/* Right: Phone, Address, Search & Emergency Button */}
        <div className="flex items-center gap-3 sm:gap-6">
          {/* Phone & Address info */}
          <div className="hidden md:flex flex-col items-end text-right">
            <a
              href="tel:88001234567"
              className="font-extrabold text-lg sm:text-xl text-[#0f172a] hover:text-[#2563eb] transition-colors"
            >
              8 (800) 123-45-67
            </a>
            <span className="text-xs text-slate-500 flex items-center justify-end gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#2563eb]" />
              г. Богучар, ул. Мжд Киевское 17-й км
            </span>
          </div>

          {/* Search Button */}
          <button
            onClick={onSearchOpen}
            className="w-10 h-10 rounded-lg bg-[#f1f5f9] text-[#2563eb] hover:bg-[#e2e8f0] flex items-center justify-center transition-all border border-slate-200"
            title="Поиск врачей"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Action Button */}
          <button
            onClick={onEmergencyCall}
            className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold text-sm shadow-md shadow-blue-500/20 transition-all active:scale-98"
          >
            <Phone className="w-4 h-4" />
            <span>Срочный вызов врача</span>
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-[#2563eb]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="w-full h-[1px] bg-slate-200" />

      {/* Navigation Links Bar */}
      <div className="hidden lg:block max-w-[1792px] mx-auto px-8 py-2.5">
        <nav className="flex items-center justify-between text-[#1e293b] font-medium text-sm">
          {navItems.map((item) => {
            const isActive = activeNav === item.name;
            return (
              <button
                key={item.name}
                onClick={() => setActiveNav(item.name)}
                className={`flex items-center gap-1.5 py-1.5 px-3 rounded-lg transition-all ${
                  isActive
                    ? 'text-[#2563eb] font-semibold bg-[#dbeafe]/60'
                    : 'hover:text-[#2563eb] hover:bg-slate-50'
                }`}
              >
                <span>{item.name}</span>
                {item.hasPlus && (
                  <Plus className="w-3.5 h-3.5 text-[#2563eb]" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-3">
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  setActiveNav(item.name);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between p-2.5 rounded-lg text-left text-sm ${
                  activeNav === item.name
                    ? 'bg-[#dbeafe] text-[#1e40af] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>{item.name}</span>
                {item.hasPlus && <Plus className="w-4 h-4 text-[#2563eb]" />}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2.5">
            <div className="text-xs text-slate-500">
              <div className="font-extrabold text-[#0f172a] text-base">8 (800) 123-45-67</div>
              <div>г. Богучар, ул. Мжд Киевское 17-й км</div>
            </div>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onEmergencyCall();
              }}
              className="w-full py-2.5 bg-[#2563eb] text-white font-semibold rounded-lg flex items-center justify-center gap-2 shadow-md shadow-blue-500/20 text-sm"
            >
              <Phone className="w-4 h-4" />
              Срочный вызов врача
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAiConsultant();
              }}
              className="w-full py-2.5 bg-[#dbeafe] text-[#1e40af] font-semibold rounded-lg flex items-center justify-center gap-2 border border-[#93c5fd]/50 text-sm"
            >
              <Bot className="w-4 h-4" />
              Онлайн ИИ Подбор Врача
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
