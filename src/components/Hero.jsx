import React from 'react';
import { ArrowRight, Calendar, Sparkles } from 'lucide-react';

export default function Hero({ onOpenMenu, onOpenReservation }) {
  return (
    <section
      id="bosh-sahifa"
      className="relative flex min-h-[84vh] items-center overflow-hidden bg-[#211510]"
    >
      {/* Background Coffee Pouring Image */}
      <img
        src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1920&q=85"
        alt="Qahva quyilishi"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
      />

      {/* Warm Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#211510]/95 via-[#211510]/75 to-[#211510]/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#211510]/80 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl animate-fade-slide-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C48349]/40 bg-[#211510]/60 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#FAF7F2] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#C48349]" />
            <span>Toshkentning eng shinam qahvaxonasi</span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.12] tracking-tight text-[#FAF7F2] sm:text-5xl lg:text-6xl">
            Har bir qultumda haqiqiy lazzat va iliqlik
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#FAF7F2]/85 sm:text-lg">
            Saralangan qahva donalari, professional baristalar va siz uchun
            yaratilgan shinam muhit.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenMenu}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-2xl bg-[#C48349] px-7 py-4 text-base font-semibold text-white shadow-lg shadow-[#C48349]/25 transition-all duration-200 hover:bg-[#A66832] hover:shadow-xl active:scale-[0.98]"
            >
              <span>Menyuni ko‘rish</span>
              <ArrowRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onOpenReservation}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-2xl border border-[#FAF7F2]/30 bg-white/10 px-7 py-4 text-base font-semibold text-[#FAF7F2] backdrop-blur-md transition-all duration-200 hover:border-[#FAF7F2]/60 hover:bg-white/20 active:scale-[0.98]"
            >
              <Calendar className="h-4.5 w-4.5 text-[#C48349]" />
              <span>Stol band qilish</span>
            </button>
          </div>

          {/* Subtle Trust Metrics */}
          <div className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-[#FAF7F2]/15 pt-7">
            <div>
              <p className="font-display text-2xl font-bold text-[#FAF7F2]">
                100%
              </p>
              <p className="mt-0.5 text-xs text-[#FAF7F2]/70">
                Saralangan Arabika
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#FAF7F2]">
                12+
              </p>
              <p className="mt-0.5 text-xs text-[#FAF7F2]/70">
                Mualliflik ichimliklar
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#FAF7F2]">
                08:00
              </p>
              <p className="mt-0.5 text-xs text-[#FAF7F2]/70">
                Har kuni ochiqmiz
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
