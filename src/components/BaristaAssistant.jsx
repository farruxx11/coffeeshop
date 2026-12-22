import React, { useState } from 'react';
import {
  Coffee,
  Sparkles,
  X,
  RotateCcw,
  Plus,
  MessageCircleHeart,
} from 'lucide-react';
import { MENU_ITEMS, formatPrice } from '../data/menuData';

const MOOD_OPTIONS = [
  { id: 'strong', label: 'Tetiklashtiruvchi (achchiqroq)' },
  { id: 'sweet', label: 'Shirin va mayin' },
  { id: 'cold', label: 'Sovuq va tetik' },
  { id: 'decaf', label: 'Kofeinsiz / Shirinlik' },
];

const MILK_PREFERENCES = [
  { id: 'with-milk', label: 'Sutli' },
  { id: 'no-milk', label: 'Sutsiz' },
];

function getRecommendations(mood, milkPref) {
  const findById = (id) => MENU_ITEMS.find((item) => item.id === id);

  if (mood === 'strong' && milkPref === 'no-milk') {
    return {
      reason:
        'Kuchli va sof qahva ta’mini yoqtiradiganlar uchun eng to‘yingan va tetiklashtiruvchi tanlovlar:',
      items: [findById('ikki-hissa-espresso'), findById('muzli-amerikano')].filter(
        Boolean
      ),
    };
  }
  if (mood === 'strong' && milkPref === 'with-milk') {
    return {
      reason:
        'Achchiq espresso ta’mi saqlangan, ammo sut bilan yumshatilgan muvozanatli ichimliklar:',
      items: [findById('flet-uayt'), findById('klassik-kapuchino')].filter(
        Boolean
      ),
    };
  }
  if (mood === 'sweet' && milkPref === 'with-milk') {
    return {
      reason:
        'Mayin sut ko‘pigi va shirin karamel-gul notalarini sevuvchilar uchun eng sevimli duet:',
      items: [findById('karamelli-latte'), findById('raf-lavandali')].filter(
        Boolean
      ),
    };
  }
  if (mood === 'sweet' && milkPref === 'no-milk') {
    return {
      reason:
        'Sutsiz, lekin yorqin va shirin mevali ta’m beruvchi o‘zgacha ichimlik va desert:',
      items: [findById('bumble-qahva'), findById('sariyogli-kruassan')].filter(
        Boolean
      ),
    };
  }
  if (mood === 'cold' && milkPref === 'with-milk') {
    return {
      reason:
        'Salqinlik va vanilli mayinlikni birlashtirgan eng zo‘r muzdek ichimliklar:',
      items: [findById('muzli-vanilli-latte'), findById('raf-lavandali')].filter(
        Boolean
      ),
    };
  }
  if (mood === 'cold' && milkPref === 'no-milk') {
    return {
      reason:
        'Issiq kunda bir zumda tetiklashtiradigan salqin va yorqin tanlovlar:',
      items: [findById('muzli-amerikano'), findById('bumble-qahva')].filter(
        Boolean
      ),
    };
  }
  if (mood === 'decaf' && milkPref === 'with-milk') {
    return {
      reason:
        'Kofeinsiz, qalbni isituvchi shokolad va qaymoqli shirinlik uyg‘unligi:',
      items: [findById('issiq-shokolad'), findById('san-sebastyan-chizkeyk')].filter(
        Boolean
      ),
    };
  }

  return {
    reason:
      'Kofeinsiz, yangi pishirilgan va shirin lazzat ulashuvchi ajoyib desertlarimiz:',
    items: [findById('sariyogli-kruassan'), findById('tiramisu-torti')].filter(
      Boolean
    ),
  };
}

export default function BaristaAssistant({ onQuickAdd }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mood, setMood] = useState(null);
  const [milkPref, setMilkPref] = useState(null);

  const resetChat = () => {
    setMood(null);
    setMilkPref(null);
  };

  const recommendation =
    mood && milkPref ? getRecommendations(mood, milkPref) : null;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {/* Mini Chat Widget */}
      {isOpen && (
        <div className="animate-fade-slide-up mb-3.5 w-[340px] max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-2xl border border-[#EAE0D5] bg-[#FAF7F2] shadow-2xl sm:w-[370px]">
          {/* Header */}
          <div className="flex items-center justify-between bg-[#211510] px-5 py-4 text-[#FAF7F2]">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C48349] text-white">
                <MessageCircleHeart className="h-4.5 w-4.5" />
              </div>
              <div>
                <h4 className="font-display text-base font-bold leading-tight">
                  Barista Maslahatchi
                </h4>
                <p className="text-[11px] text-[#FAF7F2]/75">
                  Sizga mos qahvani topamiz
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Yordamchini yopish"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-[#FAF7F2] transition-colors hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Chat Content */}
          <div className="max-h-[420px] space-y-4 overflow-y-auto p-4">
            {/* Step 1 */}
            <div className="rounded-2xl border border-[#EAE0D5] bg-white p-3.5 text-sm text-[#211510] shadow-xs">
              <p className="font-semibold">Hozir qanday qahva xohlaysiz?</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {MOOD_OPTIONS.map((option) => {
                  const selected = mood === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        setMood(option.id);
                        setMilkPref(null);
                      }}
                      className={`cursor-pointer rounded-xl px-3 py-2 text-xs font-semibold transition-all ${
                        selected
                          ? 'bg-[#C48349] text-white shadow-xs'
                          : 'border border-[#EAE0D5] bg-[#FAF7F2] text-[#211510] hover:border-[#C48349]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2 */}
            {mood && (
              <div className="animate-fade-slide-up rounded-2xl border border-[#EAE0D5] bg-white p-3.5 text-sm text-[#211510] shadow-xs">
                <p className="font-semibold">Sutli yoki sutsiz bo‘lsinmi?</p>
                <div className="mt-3 flex gap-2">
                  {MILK_PREFERENCES.map((pref) => {
                    const selected = milkPref === pref.id;
                    return (
                      <button
                        key={pref.id}
                        type="button"
                        onClick={() => setMilkPref(pref.id)}
                        className={`flex-1 cursor-pointer rounded-xl px-3 py-2 text-xs font-semibold transition-all ${
                          selected
                            ? 'bg-[#211510] text-white shadow-xs'
                            : 'border border-[#EAE0D5] bg-[#FAF7F2] text-[#211510] hover:border-[#C48349]'
                        }`}
                      >
                        {pref.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Recommendations */}
            {recommendation && (
              <div className="animate-fade-slide-up space-y-3 rounded-2xl border border-[#C48349]/40 bg-white p-3.5 shadow-xs">
                <p className="text-xs leading-relaxed text-[#211510]/80">
                  {recommendation.reason}
                </p>

                <div className="space-y-2.5">
                  {recommendation.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 rounded-xl border border-[#EAE0D5] bg-[#FAF7F2] p-2.5"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-14 w-14 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <h5 className="font-display truncate text-sm font-bold text-[#211510]">
                          {item.name}
                        </h5>
                        <p className="text-xs font-semibold text-[#C48349]">
                          {formatPrice(item.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(item)}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xl bg-[#C48349] px-3 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-[#A66832]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Savatchaga qo‘shish</span>
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={resetChat}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#EAE0D5] py-2 text-xs font-semibold text-[#211510]/75 transition-colors hover:bg-[#FAF7F2] hover:text-[#211510]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Qaytadan boshlash</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Button with Tooltip */}
      <div className="group relative flex items-center gap-3">
        {!isOpen && (
          <span className="hidden rounded-full border border-[#EAE0D5] bg-white px-3.5 py-2 text-xs font-semibold text-[#211510] shadow-md transition-all group-hover:scale-105 sm:inline-block">
            Qaysi qahva mos keladi?
          </span>
        )}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Barista Yordamchi"
          title="Qaysi qahva mos keladi?"
          className="relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-[#211510] text-[#FAF7F2] shadow-xl ring-4 ring-[#FAF7F2] transition-all duration-200 hover:scale-105 hover:bg-[#C48349]"
        >
          <Coffee className="h-6 w-6" />
          <Sparkles className="absolute right-2.5 top-2.5 h-3.5 w-3.5 text-[#C48349] group-hover:text-white" />
        </button>
      </div>
    </div>
  );
}
