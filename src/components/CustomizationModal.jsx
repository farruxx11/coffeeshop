import React, { useState } from 'react';
import { X, Check, Coffee, Plus } from 'lucide-react';
import {
  SIZE_OPTIONS,
  MILK_OPTIONS,
  EXTRA_OPTIONS,
  formatPrice,
} from '../data/menuData';

export default function CustomizationModal({ product, onClose, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState(SIZE_OPTIONS[0]);
  const [selectedMilk, setSelectedMilk] = useState(MILK_OPTIONS[0]);
  const [extraShot, setExtraShot] = useState(false);

  if (!product) return null;

  const extraCost = extraShot ? EXTRA_OPTIONS[0].price : 0;
  const totalPrice =
    product.price + selectedSize.price + selectedMilk.price + extraCost;

  const handleConfirm = () => {
    const customizations = [
      `Hajmi: ${selectedSize.label}`,
      `Sut: ${selectedMilk.label}`,
    ];
    if (extraShot) {
      customizations.push('Extra espresso shot');
    }

    onAddToCart({
      product,
      unitPrice: totalPrice,
      customizations,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#211510]/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-fade-slide-up relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#EAE0D5] bg-[#FAF7F2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Image */}
        <div className="relative h-56 w-full overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#211510]/70 via-transparent to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Yopish"
            className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#211510] shadow-md backdrop-blur-sm transition-colors hover:bg-white"
          >
            <X className="h-4.5 w-4.5" />
          </button>
          <div className="absolute bottom-4 left-5 right-5 text-white">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-[#FAF7F2]/80">
              {product.category}
            </span>
            <h3 className="font-display text-2xl font-bold">{product.name}</h3>
          </div>
        </div>

        {/* Customization Form */}
        <div className="space-y-6 p-6">
          <p className="text-sm leading-relaxed text-[#211510]/75">
            {product.description}
          </p>

          {/* Hajmi */}
          <div>
            <label className="mb-2.5 block text-xs font-bold uppercase tracking-wider text-[#211510]">
              Hajmi
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {SIZE_OPTIONS.map((size) => {
                const active = selectedSize.id === size.id;
                return (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`cursor-pointer rounded-2xl border p-3 text-left transition-all ${
                      active
                        ? 'border-[#C48349] bg-white shadow-xs ring-1 ring-[#C48349]'
                        : 'border-[#EAE0D5] bg-white/60 hover:border-[#C48349]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[#211510]">
                        {size.label}
                      </span>
                      {active && <Check className="h-3.5 w-3.5 text-[#C48349]" />}
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#211510]/60">
                      {size.volume}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#C48349]">
                      {size.price === 0 ? '0 so‘m' : `+${formatPrice(size.price)}`}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sut turi */}
          <div>
            <label className="mb-2.5 block text-xs font-bold uppercase tracking-wider text-[#211510]">
              Sut turi
            </label>
            <div className="space-y-2">
              {MILK_OPTIONS.map((milk) => {
                const active = selectedMilk.id === milk.id;
                return (
                  <button
                    key={milk.id}
                    type="button"
                    onClick={() => setSelectedMilk(milk)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 text-sm transition-all ${
                      active
                        ? 'border-[#C48349] bg-white font-semibold text-[#211510] shadow-xs ring-1 ring-[#C48349]'
                        : 'border-[#EAE0D5] bg-white/60 text-[#211510]/80 hover:border-[#C48349]/40'
                    }`}
                  >
                    <span>{milk.label}</span>
                    <span className="text-xs font-semibold text-[#C48349]">
                      {milk.price === 0 ? 'Bepul' : `+${formatPrice(milk.price)}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Qo‘shimcha */}
          <div>
            <label className="mb-2.5 block text-xs font-bold uppercase tracking-wider text-[#211510]">
              Qo‘shimcha
            </label>
            <button
              type="button"
              onClick={() => setExtraShot(!extraShot)}
              className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border px-4 py-3.5 text-sm transition-all ${
                extraShot
                  ? 'border-[#C48349] bg-white font-semibold text-[#211510] shadow-xs ring-1 ring-[#C48349]'
                  : 'border-[#EAE0D5] bg-white/60 text-[#211510]/80 hover:border-[#C48349]/40'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Coffee className="h-4 w-4 text-[#C48349]" />
                <span>Extra espresso shot</span>
              </span>
              <span className="text-xs font-semibold text-[#C48349]">
                +{formatPrice(EXTRA_OPTIONS[0].price)}
              </span>
            </button>
          </div>

          {/* Footer CTA */}
          <div className="flex items-center justify-between border-t border-[#EAE0D5] pt-5">
            <div>
              <p className="text-xs text-[#211510]/60">Umumiy narx</p>
              <p className="font-display text-2xl font-bold text-[#211510]">
                {formatPrice(totalPrice)}
              </p>
            </div>

            <button
              type="button"
              onClick={handleConfirm}
              className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-[#C48349] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#A66832] active:scale-95"
            >
              <Plus className="h-4 w-4" />
              <span>Savatchaga qo‘shish</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
