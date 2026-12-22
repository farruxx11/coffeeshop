import React, { useState } from 'react';
import { Coffee, Clock, MapPin, Send, Camera, MessageCircle } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="border-t border-[#EAE0D5] bg-[#211510] text-[#FAF7F2]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#C48349] text-white">
                <Coffee className="h-5 w-5" />
              </span>
              <span className="font-display text-xl font-bold">
                Qahva San&apos;ati
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/75">
              Saralangan arabika donalari, professional baristalar va iliq muhit
              uyg‘unlashgan sevimli qahvaxonangiz.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#bosh-sahifa"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#FAF7F2]/20 text-[#FAF7F2]/80 transition-colors hover:border-[#C48349] hover:bg-[#C48349] hover:text-white"
              >
                <Camera className="h-4 w-4" />
              </a>
              <a
                href="#bosh-sahifa"
                aria-label="Telegram"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#FAF7F2]/20 text-[#FAF7F2]/80 transition-colors hover:border-[#C48349] hover:bg-[#C48349] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Working Hours & Address */}
          <div>
            <h4 className="font-display text-base font-bold text-[#FAF7F2]">
              Ish vaqti va manzil
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-[#FAF7F2]/75">
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#C48349]" />
                <span>Har kuni: 08:00 – 23:00</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C48349]" />
                <span>Toshkent sh., Amir Temur ko‘chasi</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-base font-bold text-[#FAF7F2]">
              Tezkor havolalar
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF7F2]/75">
              <li>
                <a
                  href="#bosh-sahifa"
                  className="transition-colors hover:text-[#C48349]"
                >
                  Bosh sahifa
                </a>
              </li>
              <li>
                <a
                  href="#menyu"
                  className="transition-colors hover:text-[#C48349]"
                >
                  Menyu
                </a>
              </li>
              <li>
                <a
                  href="#biz-haqimizda"
                  className="transition-colors hover:text-[#C48349]"
                >
                  Biz haqimizda
                </a>
              </li>
              <li>
                <a
                  href="#filiallar"
                  className="transition-colors hover:text-[#C48349]"
                >
                  Filiallar
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display text-base font-bold text-[#FAF7F2]">
              Yangiliklarga obuna bo‘ling
            </h4>
            <p className="mt-3 text-sm text-[#FAF7F2]/75">
              Yangi mavsumiy ichimliklar va maxsus takliflardan birinchi bo‘lib
              xabardor bo‘ling.
            </p>
            {subscribed ? (
              <p className="mt-4 rounded-2xl border border-[#C48349]/40 bg-[#C48349]/15 px-4 py-3 text-xs font-medium text-[#FAF7F2]">
                Rahmat! Siz yangiliklarga muvaffaqiyatli obuna bo‘ldingiz.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email manzilingiz"
                  className="min-w-0 flex-1 rounded-2xl border border-[#FAF7F2]/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-[#FAF7F2]/50 focus:border-[#C48349] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Obuna bo‘lish"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-2xl bg-[#C48349] text-white transition-colors hover:bg-[#A66832]"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-[#FAF7F2]/15 pt-6 text-center text-xs text-[#FAF7F2]/55">
          © {CURRENT_YEAR} Qahva San&apos;ati. Barcha huquqlar
          himoyalangan.
        </div>
      </div>
    </footer>
  );
}
