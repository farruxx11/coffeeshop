import React from 'react';
import { Plus, SlidersHorizontal, Sparkles } from 'lucide-react';
import { CATEGORIES, MENU_ITEMS, formatPrice } from '../data/menuData';

export default function MenuSection({
  activeCategory,
  onSelectCategory,
  onSelectProduct,
  onQuickAdd,
  menuHighlight,
}) {
  const filteredItems =
    activeCategory === 'Barchasi'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menyu"
      className={`scroll-mt-20 py-20 sm:py-24 transition-all duration-500 ${
        menuHighlight ? 'ring-2 ring-[#C48349]/30 ring-offset-4 ring-offset-[#FAF7F2]' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C48349]">
              Bizning menyu
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#211510] sm:text-4xl">
              Har bir didga mos ichimlik va shirinliklar
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#211510]/70">
            Qahvani o‘z didingizga moslab sozlash uchun mahsulot kartochkasini
            bosing — hajm, sut turi va qo‘shimcha espressoni tanlang.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2.5">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`cursor-pointer rounded-2xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-[#211510] text-[#FAF7F2] shadow-sm'
                    : 'border border-[#EAE0D5] bg-white text-[#211510]/80 hover:border-[#C48349]/50 hover:text-[#211510]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() =>
                item.customizable ? onSelectProduct(item) : onQuickAdd(item)
              }
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#EAE0D5] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#C48349]/50 hover:shadow-lg"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden bg-[#FAF7F2]">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {item.badge && (
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#211510]/85 px-3 py-1 text-[11px] font-semibold text-[#FAF7F2] backdrop-blur-sm">
                    <Sparkles className="h-3 w-3 text-[#C48349]" />
                    {item.badge}
                  </span>
                )}
                {item.customizable && (
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-[#211510] shadow-xs backdrop-blur-sm">
                    <SlidersHorizontal className="h-3 w-3 text-[#C48349]" />
                    Moslash mumkin
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C48349]">
                    {item.category}
                  </span>
                  <h3 className="font-display mt-1 text-xl font-bold text-[#211510] transition-colors group-hover:text-[#C48349]">
                    {item.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#211510]/70">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#EAE0D5]/70 pt-4">
                  <span className="text-base font-bold text-[#211510]">
                    {formatPrice(item.price)}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (item.customizable) {
                        onSelectProduct(item);
                      } else {
                        onQuickAdd(item);
                      }
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-2xl bg-[#C48349] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#A66832] active:scale-95"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Savatchaga</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
