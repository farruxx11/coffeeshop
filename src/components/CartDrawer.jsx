import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  CheckCircle2,
} from 'lucide-react';
import { formatPrice } from '../data/menuData';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isOpen) return null;

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const handleCheckout = () => {
    setOrderPlaced(true);
    onClearCart();
  };

  const handleClose = () => {
    setOrderPlaced(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#211510]/55 backdrop-blur-sm"
      onClick={handleClose}
    >
      <aside
        className="animate-slide-in-right flex h-full w-full max-w-md flex-col border-l border-[#EAE0D5] bg-[#FAF7F2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EAE0D5] bg-white/80 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#C48349]" />
            <h2 className="font-display text-xl font-bold text-[#211510]">
              Savatcha
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Savatchani yopish"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#EAE0D5] bg-white text-[#211510] transition-colors hover:bg-[#FAF7F2]"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {orderPlaced ? (
            <div className="flex h-full flex-col items-center justify-center text-center animate-fade-slide-up">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h3 className="font-display mt-5 text-2xl font-bold text-[#211510]">
                Buyurtmangiz qabul qilindi!
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#211510]/70">
                Baristalarimiz ichimliklaringizni mehr bilan tayyorlashni
                boshladi. Tez orada siz bilan bog‘lanamiz.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-7 cursor-pointer rounded-2xl bg-[#C48349] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A66832]"
              >
                Menyuga qaytish
              </button>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#EAE0D5] bg-white text-[#C48349]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h3 className="font-display mt-4 text-xl font-semibold text-[#211510]">
                Savatchangiz bo‘sh
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#211510]/65">
                Menyudan o‘zingizga yoqqan qahva yoki shirinlikni tanlab
                savatchaga qo‘shing.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.cartKey}
                  className="flex gap-4 rounded-2xl border border-[#EAE0D5] bg-white p-4 shadow-xs"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-base font-bold text-[#211510]">
                          {item.product.name}
                        </h4>
                        {item.customizations?.length > 0 && (
                          <p className="mt-1 text-xs leading-snug text-[#211510]/65">
                            {item.customizations.join(' • ')}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartKey)}
                        aria-label="O‘chirish"
                        className="cursor-pointer rounded-lg p-1 text-[#211510]/40 transition-colors hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-xl border border-[#EAE0D5] bg-[#FAF7F2] px-1.5 py-1">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.cartKey, item.quantity - 1)
                          }
                          aria-label="Kamaytirish"
                          className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-lg text-[#211510] transition-colors hover:bg-white"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-5 text-center text-xs font-bold text-[#211510]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.cartKey, item.quantity + 1)
                          }
                          aria-label="Ko‘paytirish"
                          className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-lg text-[#211510] transition-colors hover:bg-white"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-[#211510]">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {!orderPlaced && cartItems.length > 0 && (
          <div className="border-t border-[#EAE0D5] bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-[#211510]/70">
                Jami:
              </span>
              <span className="font-display text-2xl font-bold text-[#211510]">
                {formatPrice(totalAmount)}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full cursor-pointer rounded-2xl bg-[#C48349] py-4 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#A66832] active:scale-[0.99]"
            >
              Buyurtma berish
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
