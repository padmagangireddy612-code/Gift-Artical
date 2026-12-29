import React from 'react';
import { Heart, Package, ShoppingBag, User, X } from 'lucide-react';
import { OrderRecord } from '../types/shop';

interface AccountModalProps {
  open: boolean;
  wishlistCount: number;
  bagCount: number;
  orders: OrderRecord[];
  onClose: () => void;
  onOpenWishlist: () => void;
  onOpenBag: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  open,
  wishlistCount,
  bagCount,
  orders,
  onClose,
  onOpenWishlist,
  onOpenBag,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#230B12]/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Guest account overview"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in relative w-full max-w-md overflow-hidden rounded-[26px] border border-[#B89352]/30 bg-[#FAF7F2] p-6 shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close account modal"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-[#3F101D] hover:bg-[#F5E6E5] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#5B1829] text-[#E6CE9E]">
            <User className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[11px] font-medium tracking-[0.06em] text-[#7B283D]">
              Atelier Guest Profile
            </p>
            <h2 className="font-editorial text-[26px] font-semibold leading-tight text-[#2B2124]">
              Your Gifting Space
            </h2>
          </div>
        </div>

        <p className="mt-4 text-[13px] leading-relaxed text-[#6A595E]">
          Your saved wishlist, shopping bag, and sample gift orders are stored locally in this
          browser — no account login required.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenWishlist();
            }}
            className="flex flex-col items-start rounded-2xl border border-[#B89352]/24 bg-white p-4 text-left transition-colors hover:border-[#5B1829] cursor-pointer"
          >
            <Heart className="h-4 w-4 text-[#B89352]" />
            <span className="tabular-nums mt-2 font-editorial text-3xl font-semibold text-[#3F101D]">
              {wishlistCount}
            </span>
            <span className="text-[12px] text-[#6A595E]">Saved in wishlist</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenBag();
            }}
            className="flex flex-col items-start rounded-2xl border border-[#B89352]/24 bg-white p-4 text-left transition-colors hover:border-[#5B1829] cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 text-[#B89352]" />
            <span className="tabular-nums mt-2 font-editorial text-3xl font-semibold text-[#3F101D]">
              {bagCount}
            </span>
            <span className="text-[12px] text-[#6A595E]">Items in bag</span>
          </button>
        </div>

        <div className="mt-6 border-t border-[#B89352]/20 pt-5">
          <p className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.04em] text-[#3F101D]">
            <Package className="h-3.5 w-3.5 text-[#B89352]" />
            <span>Recent Preview Orders</span>
          </p>

          {orders.length === 0 ? (
            <p className="mt-3 rounded-xl bg-white/80 p-4 text-[13px] text-[#6A595E]">
              No orders placed in this session yet. Try adding a gift to your bag to preview the
              atelier receipt.
            </p>
          ) : (
            <div className="mt-3 max-h-44 space-y-2.5 overflow-y-auto pr-1">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-xl border border-[#B89352]/20 bg-white p-3 text-[12px]"
                >
                  <div className="flex items-center justify-between font-semibold text-[#3F101D]">
                    <span>{order.id}</span>
                    <span className="tabular-nums">${order.total}</span>
                  </div>
                  <p className="mt-0.5 text-[#6A595E]">
                    {order.date} · {order.itemCount} {order.itemCount === 1 ? 'item' : 'items'}
                  </p>
                  <p className="mt-1 text-[#7B283D]">{order.status}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
