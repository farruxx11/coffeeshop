import React from 'react';
import { MapPin, Clock, Phone, Calendar } from 'lucide-react';
import { BRANCHES } from '../data/menuData';

export default function BranchesSection({ onOpenReservation }) {
  return (
    <section
      id="filiallar"
      className="border-t border-[#EAE0D5] bg-white/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C48349]">
            Filiallarimiz
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#211510] sm:text-4xl">
            Sizga eng yaqin shinam manzil
          </h2>
          <p className="mt-4 text-base text-[#211510]/70">
            Toshkentning uchta qulay nuqtasida sizni issiq qahva va yangi
            pishiriqlar bilan kutamiz.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {BRANCHES.map((branch) => (
            <div
              key={branch.id}
              className="flex flex-col justify-between rounded-2xl border border-[#EAE0D5] bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#C48349]/50 hover:shadow-md"
            >
              <div>
                <span className="inline-block rounded-full bg-[#FAF7F2] px-3 py-1 text-xs font-medium text-[#C48349]">
                  {branch.feature}
                </span>
                <h3 className="font-display mt-4 text-xl font-bold text-[#211510]">
                  {branch.name}
                </h3>

                <div className="mt-5 space-y-3 text-sm text-[#211510]/75">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C48349]" />
                    <span>{branch.address}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 shrink-0 text-[#C48349]" />
                    <span>{branch.hours}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#C48349]" />
                    <span>{branch.phone}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenReservation}
                className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-[#EAE0D5] bg-[#FAF7F2] px-4 py-3 text-sm font-semibold text-[#211510] transition-colors hover:border-[#C48349] hover:bg-[#C48349] hover:text-white"
              >
                <Calendar className="h-4 w-4" />
                <span>Stol band qilish</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
