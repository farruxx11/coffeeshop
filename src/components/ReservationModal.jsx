import React, { useState } from 'react';
import { X, Calendar, Clock, Users, User, CheckCircle2 } from 'lucide-react';

export default function ReservationModal({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('18:00');
  const [guests, setGuests] = useState('2');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !date) return;
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setName('');
    setDate('');
    setTime('18:00');
    setGuests('2');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#211510]/60 p-4 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="animate-fade-slide-up relative w-full max-w-md rounded-2xl border border-[#EAE0D5] bg-[#FAF7F2] p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Yopish"
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#EAE0D5] bg-white text-[#211510] transition-colors hover:bg-[#FAF7F2]"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="font-display mt-4 text-2xl font-bold text-[#211510]">
              Stolingiz band qilindi!
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#211510]/75">
              Hurmatli <span className="font-semibold">{name}</span>,{' '}
              <span className="font-semibold">{date}</span> kuni soat{' '}
              <span className="font-semibold">{time}</span> da{' '}
              <span className="font-semibold">{guests} kishi</span> uchun shinam
              joyimiz sizni kutadi.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 w-full cursor-pointer rounded-2xl bg-[#C48349] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#A66832]"
            >
              Yopish
            </button>
          </div>
        ) : (
          <>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C48349]">
              Oldindan bron
            </span>
            <h3 className="font-display mt-1.5 text-2xl font-bold text-[#211510]">
              Stol band qilish
            </h3>
            <p className="mt-1.5 text-sm text-[#211510]/70">
              Qulay vaqt va mehmonlar sonini kiriting — siz uchun eng shinam
              stolinimizni tayyorlab qo‘yamiz.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#211510]">
                  Ismingiz
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C48349]" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Masalan, Aziza"
                    className="w-full rounded-2xl border border-[#EAE0D5] bg-white py-3 pl-10 pr-4 text-sm text-[#211510] placeholder:text-[#211510]/40 focus:border-[#C48349] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#211510]">
                    Sana
                  </label>
                  <div className="relative">
                    <Calendar className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C48349]" />
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-2xl border border-[#EAE0D5] bg-white py-3 pl-10 pr-3 text-sm text-[#211510] focus:border-[#C48349] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#211510]">
                    Vaqt
                  </label>
                  <div className="relative">
                    <Clock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C48349]" />
                    <input
                      type="time"
                      required
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full rounded-2xl border border-[#EAE0D5] bg-white py-3 pl-10 pr-3 text-sm text-[#211510] focus:border-[#C48349] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#211510]">
                  Mehmonlar soni
                </label>
                <div className="relative">
                  <Users className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C48349]" />
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full rounded-2xl border border-[#EAE0D5] bg-white py-3 pl-10 pr-4 text-sm text-[#211510] focus:border-[#C48349] focus:outline-none"
                  >
                    <option value="1">1 kishi</option>
                    <option value="2">2 kishi</option>
                    <option value="3">3 kishi</option>
                    <option value="4">4 kishi</option>
                    <option value="6">6 kishi</option>
                    <option value="8+">8+ kishi (katta davra)</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 w-full cursor-pointer rounded-2xl bg-[#C48349] py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#A66832] active:scale-[0.99]"
              >
                Band qilish
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
