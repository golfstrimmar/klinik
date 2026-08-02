import React, { useState, useMemo, useEffect } from 'react';
import { Header } from './components/Header';
import { BreadcrumbsAndTitle } from './components/BreadcrumbsAndTitle';
import { SidebarFilters } from './components/SidebarFilters';
import { DoctorCard } from './components/DoctorCard';
import { DoctorCardSkeleton } from './components/DoctorCardSkeleton';
import { Pagination } from './components/Pagination';
import { Footer } from './components/Footer';
import { EmergencyModal } from './components/EmergencyModal';
import { AppointmentModal } from './components/AppointmentModal';
import { DoctorDetailModal } from './components/DoctorDetailModal';
import { DoctorSearchModal } from './components/DoctorSearchModal';
import { AiAssistantDrawer } from './components/AiAssistantDrawer';
import { DOCTORS_DATA } from './data/doctors';
import { Doctor, ConsultationForm } from './types';
import { Search, SlidersHorizontal, Sparkles, CheckCircle2 } from 'lucide-react';

export default function App() {
  // State
  const [activeNav, setActiveNav] = useState('О клинике');
  const [selectedSpecialty, setSelectedSpecialty] = useState('Все врачи');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'rating' | 'experience' | 'name'>('rating');
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const itemsPerPage = 6;

  // Trigger loading state briefly whenever filtering, sorting, or pagination changes
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [selectedSpecialty, searchQuery, sortBy, currentPage]);

  // Modals state
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  // Global Toast notification for callbacks
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Filter & Sort Doctors
  const filteredDoctors = useMemo(() => {
    return DOCTORS_DATA.filter((doc) => {
      const matchSpecialty =
        selectedSpecialty === 'Все врачи' ||
        doc.specialization === selectedSpecialty;

      const matchSearch =
        !searchQuery.trim() ||
        doc.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.specialization.toLowerCase().includes(searchQuery.toLowerCase());

      return matchSpecialty && matchSearch;
    }).sort((a, b) => {
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      if (sortBy === 'experience') return b.experienceYears - a.experienceYears;
      if (sortBy === 'name') return a.fullName.localeCompare(b.fullName);
      return 0;
    });
  }, [selectedSpecialty, searchQuery, sortBy]);

  // Paginated Doctors
  const totalPages = Math.max(1, Math.ceil(filteredDoctors.length / itemsPerPage));
  const paginatedDoctors = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredDoctors.slice(start, start + itemsPerPage);
  }, [filteredDoctors, currentPage, itemsPerPage]);

  const handleSpecialtyChange = (spec: string) => {
    setSelectedSpecialty(spec);
    setCurrentPage(1);
  };

  const handleBookAppointment = (doc: Doctor) => {
    setSelectedDoctor(doc);
    setIsAppointmentOpen(true);
  };

  const handleViewDetails = (doc: Doctor) => {
    setSelectedDoctor(doc);
    setIsDetailOpen(true);
  };

  const handleConsultationSubmit = (form: ConsultationForm) => {
    showToast(`Заявка от ${form.name} принята! Мы перезвоним вам в течение 5 минут.`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-[#0f172a]">
      {/* Toast Banner */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 bg-[#0f172a] text-white px-5 py-3.5 rounded-lg shadow-xl border border-[#2563eb] flex items-center gap-3 animate-slideDown">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Header matching Figma Хедер */}
      <Header
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        onEmergencyCall={() => setIsEmergencyOpen(true)}
        onSearchOpen={() => setIsSearchModalOpen(true)}
        onOpenAiConsultant={() => setIsAiDrawerOpen(true)}
      />

      {/* Breadcrumbs & Section Title matching Figma Frame 18 + Group 19 */}
      <BreadcrumbsAndTitle
        currentCategory={selectedSpecialty}
        totalDoctorsCount={filteredDoctors.length}
      />

      {/* Main Two-Column Layout */}
      <main className="max-w-[1792px] mx-auto px-4 sm:px-8 py-6 flex-1 w-full">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Left Sidebar (Specialties + Free Consultation Form) matching Figma Frame 31 & Frame 94 */}
          <SidebarFilters
            selectedSpecialty={selectedSpecialty}
            onSelectSpecialty={handleSpecialtyChange}
            onSubmitConsultation={handleConsultationSubmit}
          />

          {/* Right Main Content (Search/Sort Bar + Doctors Grid + Pagination) matching Figma Frame 149 */}
          <div className="flex-1 w-full flex flex-col gap-6">
            
            {/* Top Toolbar (Quick Search, Filter Chips, Sort) */}
            <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
              
              {/* Search Box */}
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-[#2563eb] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Поиск по имени врача..."
                  className="w-full pl-9 pr-3 py-2 bg-[#f8fafc] border border-slate-200 rounded-lg text-sm text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#2563eb] transition-all"
                />
              </div>

              {/* Sorting & AI Assistant quick button */}
              <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                <button
                  onClick={() => setIsAiDrawerOpen(true)}
                  className="px-3.5 py-2 bg-[#dbeafe] hover:bg-[#bfdbfe] text-[#1e40af] border border-[#93c5fd]/50 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-all shadow-2xs"
                >
                  <Sparkles className="w-4 h-4 text-[#2563eb]" />
                  <span>Подобрать врача с ИИ</span>
                </button>

                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <SlidersHorizontal className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-500 hidden sm:inline">Сортировка:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-[#f8fafc] border border-slate-200 rounded-lg px-2.5 py-2 text-xs sm:text-sm font-medium text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                  >
                    <option value="rating">По рейтингу</option>
                    <option value="experience">По стажу</option>
                    <option value="name">По алфавиту</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Doctors Grid matching Figma Frame 31, 32, 33, 34 */}
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {Array.from({ length: itemsPerPage }).map((_, idx) => (
                  <DoctorCardSkeleton key={idx} />
                ))}
              </div>
            ) : paginatedDoctors.length === 0 ? (
              <div className="py-16 text-center bg-slate-50 rounded-xl border border-slate-200 p-8 flex flex-col items-center gap-3">
                <p className="text-lg font-bold text-[#0f172a]">
                  Врачей по заданному критерию не найдено
                </p>
                <p className="text-sm text-slate-500 max-w-md">
                  Попробуйте изменить категорию или сбросить поисковый запрос
                </p>
                <button
                  onClick={() => {
                    setSelectedSpecialty('Все врачи');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 bg-[#2563eb] text-white font-medium text-sm rounded-lg shadow-sm hover:bg-[#1d4ed8] transition-all"
                >
                  Показать всех врачей
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginatedDoctors.map((doc) => (
                  <DoctorCard
                    key={doc.id}
                    doctor={doc}
                    onBookAppointment={handleBookAppointment}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>
            )}

            {/* Pagination matching Figma Frame 35 & Frame 37 */}
            {filteredDoctors.length > 0 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={(page) => {
                  setCurrentPage(page);
                  window.scrollTo({ top: 250, behavior: 'smooth' });
                }}
              />
            )}
          </div>
        </div>
      </main>

      {/* Footer matching Figma Футер */}
      <Footer
        onSelectCategory={(cat) => {
          setSelectedSpecialty(cat);
          window.scrollTo({ top: 250, behavior: 'smooth' });
        }}
        onSubmitConsultation={handleConsultationSubmit}
        onOpenAiConsultant={() => setIsAiDrawerOpen(true)}
      />

      {/* Interactive Modals */}
      <EmergencyModal
        isOpen={isEmergencyOpen}
        onClose={() => setIsEmergencyOpen(false)}
      />

      <AppointmentModal
        isOpen={isAppointmentOpen}
        doctor={selectedDoctor}
        onClose={() => setIsAppointmentOpen(false)}
      />

      <DoctorDetailModal
        isOpen={isDetailOpen}
        doctor={selectedDoctor}
        onClose={() => setIsDetailOpen(false)}
        onBook={handleBookAppointment}
      />

      <DoctorSearchModal
        isOpen={isSearchModalOpen}
        doctors={DOCTORS_DATA}
        onClose={() => setIsSearchModalOpen(false)}
        onSelectDoctor={handleViewDetails}
      />

      <AiAssistantDrawer
        isOpen={isAiDrawerOpen}
        onClose={() => setIsAiDrawerOpen(false)}
        doctors={DOCTORS_DATA}
        onSelectDoctorToBook={handleBookAppointment}
      />
    </div>
  );
}
