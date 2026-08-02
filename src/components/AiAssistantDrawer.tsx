import React, { useState } from 'react';
import { X, Bot, Send, User, Sparkles, Calendar, Loader2 } from 'lucide-react';
import { Doctor } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  doctors: Doctor[];
  onSelectDoctorToBook: (doctor: Doctor) => void;
}

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  recommendedDoctorId?: string;
}

export const AiAssistantDrawer: React.FC<Props> = ({
  isOpen,
  onClose,
  doctors,
  onSelectDoctorToBook,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: 'Здравствуйте! Я интеллектуальный ассистент клиники. Опишите ваши симптомы или вопросы, и я помогу вам выбрать нужного специалиста для записи на прием.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input.trim();
    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: userText,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai-consultant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symptoms: userText,
          doctorsList: doctors.map((d) => ({
            id: d.id,
            name: d.fullName,
            spec: d.specialization,
            pos: d.position,
          })),
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            sender: 'ai',
            text: data.reply,
            recommendedDoctorId: data.recommendedDoctorId,
          },
        ]);
      } else {
        throw new Error('API request failed');
      }
    } catch {
      const lower = userText.toLowerCase();
      let docRec = doctors[0];
      let replyText = 'Рекомендуем обратиться к нашему терапевту или кардиологу для прохождения первичного осмотра и сдачи анализов.';

      if (lower.includes('сердц') || lower.includes('давлен') || lower.includes('пульс') || lower.includes('боль в груди')) {
        docRec = doctors.find((d) => d.specialization === 'Кардиология') || doctors[0];
        replyText = `Учитывая описанные симптомы (сердечно-сосудистая система), настоятельно рекомендуем записаться к нашему ведущему кардиологу: ${docRec.fullName} (${docRec.position}).`;
      } else if (lower.includes('хирург') || lower.includes('боль') || lower.includes('операци') || lower.includes('нога')) {
        docRec = doctors.find((d) => d.specialization === 'Хирургия') || doctors[1];
        replyText = `С указанными жалобами вам лучше всего обратиться к специалисту отделения хирургии: ${docRec.fullName}.`;
      } else if (lower.includes('стресс') || lower.includes('тревог') || lower.includes('алког') || lower.includes('зависим') || lower.includes('депресс')) {
        docRec = doctors.find((d) => d.specialization === 'Психология' || d.specialization === 'Наркология') || doctors[2];
        replyText = `Для решения этих вопросов рекомендуем обратится к нашему психотерапевту/наркологу: ${docRec.fullName}.`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: replyText,
          recommendedDoctorId: docRec.id,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[440px] bg-white shadow-2xl border-l border-slate-200 flex flex-col animate-slideLeft">
      {/* Header */}
      <div className="bg-[#0f172a] text-white p-4 sm:p-5 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#2563eb] flex items-center justify-center text-white shrink-0 shadow-md shadow-blue-500/20">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm flex items-center gap-1.5">
              <span>ИИ Ассистент Клиники</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            </h3>
            <p className="text-[11px] text-slate-400">Подбор врача по симптомам</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-all"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#f8fafc]">
        {messages.map((msg) => {
          const matchedDoctor = doctors.find((d) => d.id === msg.recommendedDoctorId);
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${
                msg.sender === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs shrink-0 ${
                  msg.sender === 'user'
                    ? 'bg-[#0f172a] text-white'
                    : 'bg-[#2563eb] text-white'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
              </div>

              <div className="flex flex-col gap-2 max-w-[82%]">
                <div
                  className={`p-3 rounded-xl text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#0f172a] text-white rounded-tr-none'
                      : 'bg-white text-[#0f172a] border border-slate-200 rounded-tl-none shadow-2xs'
                  }`}
                >
                  {msg.text}
                </div>

                {/* Recommended Doctor Card inside chat */}
                {matchedDoctor && (
                  <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs flex items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2 overflow-hidden">
                      <img
                        src={matchedDoctor.image}
                        alt={matchedDoctor.fullName}
                        className="w-9 h-9 rounded-full object-cover shrink-0 border border-slate-200"
                      />
                      <div className="min-w-0">
                        <div className="font-bold text-xs text-[#0f172a] truncate">
                          {matchedDoctor.fullName}
                        </div>
                        <div className="text-[10px] text-slate-500 truncate">
                          {matchedDoctor.specialization}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        onClose();
                        onSelectDoctorToBook(matchedDoctor);
                      }}
                      className="px-2.5 py-1.5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-[11px] font-semibold rounded-lg flex items-center gap-1 shrink-0 shadow-xs"
                    >
                      <Calendar className="w-3 h-3" />
                      <span>Записаться</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-slate-500 bg-white p-3 rounded-xl border border-slate-200 w-fit">
            <Loader2 className="w-4 h-4 animate-spin text-[#2563eb]" />
            <span>Ассистент подбирает рекомендации...</span>
          </div>
        )}
      </div>

      {/* Input form */}
      <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-200 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Опишите, что вас беспокоит..."
          className="flex-1 px-3.5 py-2.5 bg-[#f8fafc] border border-slate-200 rounded-lg text-sm text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="px-3.5 py-2.5 bg-[#2563eb] hover:bg-[#1d4ed8] disabled:opacity-50 text-white rounded-lg transition-all flex items-center justify-center shrink-0 shadow-md shadow-blue-500/20"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
