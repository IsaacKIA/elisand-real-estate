"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  X,
  MessageCircle,
  Video,
  Calendar,
  CheckCircle2,
} from "lucide-react";
import {
  CURRENCIES,
  SHOP_CATEGORIES,
  SHOP_ITEMS,
  formatShopPrice,
  type CurrencyCode,
  type ShopCategory,
  type ShopItem,
} from "@/data/shop";
import { COMPANY } from "@/data/elisand";

interface BasketEntry {
  item: ShopItem;
  qty: number;
}

export function ShopMarketplace() {
  const [category, setCategory] = useState<"All" | ShopCategory>("All");
  const [currency, setCurrency] = useState<CurrencyCode>("GHS");
  const [query, setQuery] = useState("");
  const [basket, setBasket] = useState<BasketEntry[]>([]);
  const [basketOpen, setBasketOpen] = useState(false);

  // Inspection / Video Walk drawer state for Land & Properties
  const [inspectItem, setInspectItem] = useState<ShopItem | null>(null);
  const [quickViewItem, setQuickViewItem] = useState<ShopItem | null>(null);
  const [inspectMode, setInspectMode] = useState<"In-Person Site Visit" | "Live Video Walk (Diaspora)">(
    "In-Person Site Visit"
  );
  const [inspectName, setInspectName] = useState("");
  const [inspectPhone, setInspectPhone] = useState("");
  const [inspectSubmitted, setInspectSubmitted] = useState(false);

  const filteredItems = useMemo(() => {
    return SHOP_ITEMS.filter((item) => {
      const matchesCat = category === "All" || item.category === category;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q) ||
        item.specs.some((s) => s.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [category, query]);

  const addToBasket = (item: ShopItem) => {
    setBasket((prev) => {
      const existing = prev.find((e) => e.item.id === item.id);
      if (existing) {
        return prev.map((e) =>
          e.item.id === item.id
            ? { ...e, qty: e.qty + (item.stepQty ?? 1) }
            : e
        );
      }
      return [...prev, { item, qty: item.defaultQty ?? 1 }];
    });
    setBasketOpen(true);
  };

  const updateQty = (id: string, delta: number) => {
    setBasket((prev) =>
      prev
        .map((e) => (e.item.id === id ? { ...e, qty: e.qty + delta } : e))
        .filter((e) => e.qty > 0)
    );
  };

  const removeFromBasket = (id: string) => {
    setBasket((prev) => prev.filter((e) => e.item.id !== id));
  };

  const basketTotalGHS = basket.reduce(
    (sum, entry) => sum + (entry.item.priceGHS ?? 0) * entry.qty,
    0
  );

  const basketWhatsappText = encodeURIComponent(
    `Hello Elisand Shop, please prepare an official quote for:\n` +
      basket
        .map(
          (e) =>
            `• ${e.item.title} (${e.item.listingType}) × ${e.qty} | Est. ${formatShopPrice(
              (e.item.priceGHS ?? 0) * e.qty,
              currency
            )}`
        )
        .join("\n") +
      `\n\nEstimated Total (${currency}): ${formatShopPrice(basketTotalGHS, currency)}`
  );

  const inspectWhatsappText = inspectItem
    ? encodeURIComponent(
        `Hello Elisand, I would like to book a ${inspectMode} for:\n• ${inspectItem.title}\n• Location: ${inspectItem.location}\n• Indicative Price: ${formatShopPrice(
          inspectItem.priceGHS,
          currency
        )}\n• Name: ${inspectName || "Prospective Buyer"}\n• Phone: ${inspectPhone || "Provided on WhatsApp"}`
      )
    : "";

  return (
    <div className="space-y-10">
      {/* Control Toolbar: Categories + Search + Currency + Quote Basket */}
      <div className="bg-white p-5 sm:p-6 border border-slate-900/15 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {SHOP_CATEGORIES.map((cat) => {
              const active = category === cat;
              const count =
                cat === "All"
                  ? SHOP_ITEMS.length
                  : SHOP_ITEMS.filter((i) => i.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer inline-flex items-center gap-2 ${
                    active
                      ? "bg-navy-950 text-white"
                      : "bg-surface text-slate-700 hover:bg-surface-alt"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 ${
                      active ? "bg-white/15 text-teal-100" : "bg-white text-slate-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Currency Switcher + Quote Basket Trigger */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              className="inline-flex items-center p-1 bg-surface border border-slate-200"
              role="group"
              aria-label="Select display currency"
            >
              {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  className={`px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    currency === code
                      ? "bg-white text-navy-950 shadow-xs"
                      : "text-slate-500 hover:text-navy-900"
                  }`}
                >
                  {CURRENCIES[code].symbol} {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setBasketOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] bg-crimson-600 hover:bg-crimson-700 text-white transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Quote Basket</span>
              <span className="px-1.5 py-0.5 bg-white/20 text-[11px]">
                {basket.length}
              </span>
            </button>
          </div>
        </div>

        {/* Search Input + Honesty Note */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Cape Coast plots, 6-inch blocks, concrete mixer..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface border border-slate-200/80 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy-900/15"
            />
          </div>
          <p className="text-xs text-slate-500">
            Indicative prices shown in <strong>{CURRENCIES[currency].label}</strong>.
            Final quotes confirmed in writing before payment.
          </p>
        </div>
      </div>

      {/* Listings Grid */}
      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
          <p className="font-serif text-xl font-semibold text-navy-950">
            No matching listings found
          </p>
          <p className="text-sm text-slate-500 mt-1">
            Try clearing your search or switching categories.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const inBasket = basket.find((e) => e.item.id === item.id);
            return (
              <motion.article
                layout
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
                className="group bg-white overflow-hidden border border-slate-900/15 hover:border-navy-950/40 hover:shadow-[0_20px_48px_rgba(7,21,68,0.08)] transition-all flex flex-col"
              >
                {/* Image (Click to Quick-View) */}
                <div
                  onClick={() => setQuickViewItem(item)}
                  className="relative h-56 w-full bg-surface-alt overflow-hidden cursor-pointer"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/10 to-transparent" />

                  {/* Top Tags */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 bg-white/95 text-navy-950 text-[10px] font-semibold uppercase tracking-[0.14em]">
                      {item.listingType}
                    </span>
                    <span
                      className={`px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                        item.status === "Limited"
                          ? "bg-crimson-600 text-white"
                          : "bg-teal-700 text-white"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  {/* Bottom Price Overlay */}
                  <div className="absolute bottom-3.5 left-4 right-4 text-white">
                    <p className="font-serif text-2xl font-semibold tracking-tight">
                      {formatShopPrice(item.priceGHS, currency)}
                    </p>
                    <p className="text-xs text-white/80">{item.unit}</p>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-teal-700 uppercase tracking-wider">
                        {item.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <MapPin className="w-3.5 h-3.5" />
                        {item.location.split(",")[0]}
                      </span>
                    </div>

                    <h3
                      onClick={() => setQuickViewItem(item)}
                      className="font-serif text-xl font-semibold text-navy-950 mt-2 leading-snug cursor-pointer hover:text-crimson-600 transition-colors"
                    >
                      {item.title}
                    </h3>

                    <div className="mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-navy-50 text-navy-900 text-xs font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
                      {item.badge}
                    </div>

                    <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                      {item.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.specs.map((spec) => (
                        <span
                          key={spec}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-surface text-slate-700 border border-slate-200/70"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Context-Aware Action */}
                  <div className="pt-4 border-t border-slate-200">
                    {item.mode === "inspection" ? (
                      <button
                        type="button"
                        onClick={() => {
                          setInspectItem(item);
                          setInspectSubmitted(false);
                        }}
                        className="w-full py-3.5 px-4 text-xs font-semibold uppercase tracking-[0.14em] text-white bg-navy-950 hover:bg-navy-900 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Calendar className="w-4 h-4 text-teal-100" />
                        Book Inspection / Video Walk
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => addToBasket(item)}
                        className={`w-full py-3.5 px-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer ${
                          inBasket
                            ? "bg-teal-700 hover:bg-teal-600 text-white"
                            : "bg-crimson-600 hover:bg-crimson-700 text-white"
                        }`}
                      >
                        <ShoppingBag className="w-4 h-4" />
                        {inBasket
                          ? `In Quote Basket (${inBasket.qty}) · Add More`
                          : "Add to Quote Basket"}
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* QUICK-VIEW LIGHTBOX MODAL */}
      <AnimatePresence>
        {quickViewItem && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuickViewItem(null)}
              className="fixed inset-0 bg-navy-950/70 backdrop-blur-xs z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-4 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-3xl bg-white z-50 shadow-2xl overflow-y-auto max-h-[90vh] border border-slate-200"
            >
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-6 relative min-h-[260px] md:min-h-[420px] bg-surface-alt">
                  <Image
                    src={quickViewItem.image}
                    alt={quickViewItem.title}
                    fill
                    className="object-cover"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-white/95 text-navy-950 text-[10px] font-semibold uppercase tracking-[0.16em]">
                    {quickViewItem.listingType}
                  </span>
                </div>
                <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-teal-700 font-semibold">
                        {quickViewItem.category} · {quickViewItem.location}
                      </p>
                      <button
                        type="button"
                        onClick={() => setQuickViewItem(null)}
                        aria-label="Close quick view"
                        className="p-1 text-slate-400 hover:text-navy-950 cursor-pointer"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-navy-950 leading-snug">
                      {quickViewItem.title}
                    </h3>
                    <p className="font-serif text-2xl font-semibold text-crimson-600">
                      {formatShopPrice(quickViewItem.priceGHS, currency)}{" "}
                      <span className="text-xs font-sans font-normal text-slate-500">
                        ({quickViewItem.unit})
                      </span>
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {quickViewItem.summary}
                    </p>
                    <ul className="space-y-1.5 pt-2 border-t border-slate-200">
                      {quickViewItem.specs.map((s) => (
                        <li key={s} className="text-xs text-slate-700 flex items-center gap-2">
                          <span className="w-1 h-1 bg-crimson-600 shrink-0" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-200">
                    {quickViewItem.mode === "inspection" ? (
                      <button
                        type="button"
                        onClick={() => {
                          const target = quickViewItem;
                          setQuickViewItem(null);
                          setInspectItem(target);
                          setInspectSubmitted(false);
                        }}
                        className="w-full py-3.5 px-4 bg-navy-950 hover:bg-navy-900 text-white text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
                      >
                        Book Inspection / Video Walk
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          const target = quickViewItem;
                          setQuickViewItem(null);
                          addToBasket(target);
                        }}
                        className="w-full py-3.5 px-4 bg-crimson-600 hover:bg-crimson-700 text-white text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
                      >
                        Add to Quote Basket
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* SLIDE-OVER QUOTE BASKET DRAWER (Blocks, Materials & Equipment) */}
      <AnimatePresence>
        {basketOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setBasketOpen(false)}
              className="fixed inset-0 bg-navy-950/50 backdrop-blur-xs z-50"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-xl font-semibold text-navy-950">
                    Your Quote Basket
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Materials & Equipment · indicative estimate in {currency}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setBasketOpen(false)}
                  aria-label="Close quote basket"
                  className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {basket.length === 0 ? (
                  <div className="text-center py-14 space-y-2">
                    <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto" />
                    <p className="font-semibold text-navy-950">Your basket is empty</p>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto">
                      Add blocks, borehole kits, or equipment rentals/purchases to build
                      an instant itemized quote.
                    </p>
                  </div>
                ) : (
                  basket.map(({ item, qty }) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-2xl bg-surface border border-slate-200/80 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold text-navy-950">
                            {item.title}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {formatShopPrice(item.priceGHS, currency)} · {item.unit}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromBasket(item.id)}
                          aria-label={`Remove ${item.title}`}
                          className="text-slate-400 hover:text-crimson-600 p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="inline-flex items-center gap-2 bg-white rounded-xl border border-slate-200 p-1">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -(item.stepQty ?? 1))}
                            className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-sm font-semibold px-2 min-w-[3rem] text-center">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, item.stepQty ?? 1)}
                            className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="font-semibold text-sm text-navy-950">
                          {formatShopPrice((item.priceGHS ?? 0) * qty, currency)}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {basket.length > 0 && (
                <div className="p-6 border-t border-slate-200 bg-surface space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-600">
                      Estimated Total ({currency})
                    </span>
                    <span className="font-serif text-2xl font-semibold text-navy-950">
                      {formatShopPrice(basketTotalGHS, currency)}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Delivery cost & bulk discounts are confirmed in writing by our Cape
                    Coast yard before you pay.
                  </p>
                  <a
                    href={`https://wa.me/${COMPANY.whatsappNumber}?text=${basketWhatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-5 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send Itemized Quote on WhatsApp
                  </a>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* SLIDE-OVER INSPECTION / VIDEO WALK DRAWER (Land & Properties) */}
      <AnimatePresence>
        {inspectItem && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setInspectItem(null)}
              className="fixed inset-0 bg-navy-950/50 backdrop-blur-xs z-50"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-teal-700 font-semibold">
                    Verified Listing Inquiry
                  </p>
                  <h2 className="font-serif text-xl font-semibold text-navy-950 mt-0.5">
                    Book a Site Inspection
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectItem(null)}
                  aria-label="Close inspection drawer"
                  className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="p-4 rounded-2xl bg-surface border border-slate-200/80 space-y-1">
                  <p className="font-serif text-lg font-semibold text-navy-950">
                    {inspectItem.title}
                  </p>
                  <p className="text-xs text-slate-500">{inspectItem.location}</p>
                  <p className="text-base font-bold text-crimson-600 pt-1">
                    {formatShopPrice(inspectItem.priceGHS, currency)}{" "}
                    <span className="text-xs font-normal text-slate-500">
                      ({inspectItem.unit})
                    </span>
                  </p>
                </div>

                {inspectSubmitted ? (
                  <div className="p-6 rounded-2xl bg-teal-50 border border-teal-200 space-y-3">
                    <CheckCircle2 className="w-8 h-8 text-teal-700" />
                    <h3 className="font-serif text-xl font-semibold text-navy-950">
                      Inspection request ready
                    </h3>
                    <p className="text-sm text-slate-600">
                      Tap below to confirm your slot instantly with our Cape Coast
                      property team on WhatsApp:
                    </p>
                    <a
                      href={`https://wa.me/${COMPANY.whatsappNumber}?text=${inspectWhatsappText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-4 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-sm font-semibold inline-flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Confirm Slot on WhatsApp
                    </a>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setInspectSubmitted(true);
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                        How would you like to view it?
                      </p>
                      <div className="grid grid-cols-1 gap-2">
                        {(
                          [
                            "In-Person Site Visit",
                            "Live Video Walk (Diaspora)",
                          ] as const
                        ).map((mode) => (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setInspectMode(mode)}
                            className={`p-3.5 rounded-xl border text-left text-sm font-semibold flex items-center gap-2.5 cursor-pointer ${
                              inspectMode === mode
                                ? "bg-navy-950 text-white border-navy-950"
                                : "bg-surface text-slate-700 border-slate-200"
                            }`}
                          >
                            {mode.includes("Video") ? (
                              <Video className="w-4 h-4 text-teal-100" />
                            ) : (
                              <MapPin className="w-4 h-4 text-crimson-500" />
                            )}
                            {mode}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                        Your Name
                      </label>
                      <input
                        required
                        type="text"
                        value={inspectName}
                        onChange={(e) => setInspectName(e.target.value)}
                        placeholder="e.g. Nana Yaw"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-surface text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy-900/15"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                        Phone / WhatsApp Number
                      </label>
                      <input
                        required
                        type="tel"
                        value={inspectPhone}
                        onChange={(e) => setInspectPhone(e.target.value)}
                        placeholder="+233... or +44..."
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-surface text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy-900/15"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 px-5 rounded-xl bg-crimson-600 hover:bg-crimson-700 text-white text-sm font-semibold cursor-pointer"
                    >
                      Request {inspectMode}
                    </button>
                  </form>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
