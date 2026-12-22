import React from 'react';
import { Award, Flame, HeartHandshake } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Flame,
    title: 'Haftalik barra qovurish',
    text: 'Efiopiya, Kolumbiya va Braziliyadan keltirilgan yashil donalarni o‘zimizning qovurish seximizda mehr bilan tayyorlaymiz.',
  },
  {
    icon: Award,
    title: 'Tajribali baristalar',
    text: 'Har bir finjon harorat, bosim va sut mikroköpigining aniq muvozanati bilan tayyorlanadi.',
  },
  {
    icon: HeartHandshake,
    title: 'Shinam va sokin muhit',
    text: 'Do‘stlar bilan suhbat, kitob mutolaasi yoki ijodiy ish uchun qulay, iliq va ilhomlantiruvchi makon.',
  },
];

export default function AboutSection() {
  return (
    <section id="biz-haqimizda" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image Composition */}
          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-[#EAE0D5] bg-white p-2 shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80"
                alt="Qahva tayyorlash jarayoni"
                className="h-[380px] w-full rounded-xl object-cover sm:h-[440px]"
              />
            </div>
            <div className="absolute -bottom-6 right-4 rounded-2xl border border-[#EAE0D5] bg-white/95 p-5 shadow-lg backdrop-blur-md sm:right-8">
              <p className="font-display text-2xl font-bold text-[#C48349]">
                5 yillik
              </p>
              <p className="text-xs font-medium text-[#211510]/75">
                Qahva san&apos;ati tajribasi
              </p>
            </div>
          </div>

          {/* Story Content */}
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C48349]">
              Biz haqimizda
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#211510] sm:text-4xl">
              Qahva — bu shunchaki ichimlik emas, balki kichik bir marosim
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#211510]/75">
              «Qahva San&apos;ati»da biz har bir mehmonimizga shahar shovqinidan
              biroz tin olib, haqiqiy ta’mdan zavqlanish imkonini beramiz.
              Tabiiy ingredientlar, iliq yorug‘lik va samimiy tabassum — bizning
              tashrif qog‘ozimiz.
            </p>

            <div className="mt-8 space-y-5">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-2xl border border-[#EAE0D5] bg-white p-4 transition-all hover:border-[#C48349]/40 hover:shadow-xs"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FAF7F2] text-[#C48349]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#211510]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#211510]/70">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
