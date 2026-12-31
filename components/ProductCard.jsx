"use client";

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Images } from 'lucide-react';
import {
  getEffectiveStockStatus,
  getStockMeta,
  normalizeColors,
} from '@/lib/stock';

export default function ProductCard({ item }) {
  const {
    title,
    price,
    image,
    images,
    brand,
    collection,
    caliber,
    category,
    type,
    featured,
    stockQuantity,
    colors,
  } = item;

  const allImages = Array.from(
    new Set(
      [...(Array.isArray(images) ? images : []), ...(image ? [image] : [])].filter(
        Boolean
      )
    )
  );

  const availableColors = normalizeColors(colors);
  const stockStatus = getEffectiveStockStatus(item);
  const stockMeta = stockStatus ? getStockMeta(stockStatus) : null;
  const isOutOfStock = stockStatus === 'out_of_stock';

  const [activeIndex, setActiveIndex] = useState(0);
  const [failedUrls, setFailedUrls] = useState({});

  const validImages = allImages.filter((url) => !failedUrls[url]);
  const currentUrl = validImages[activeIndex % Math.max(validImages.length, 1)] || null;
  const hasMultiple = validImages.length > 1;

  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + validImages.length) % validImages.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % validImages.length);
  };

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group relative bg-neutral-900 border border-white/5 rounded-xl overflow-hidden hover:border-[var(--primary)]/30 transition-all duration-500 shadow-xl flex flex-col"
    >
      {featured && (
        <div className="absolute top-4 left-4 z-10 bg-[var(--primary)] text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
          Featured
        </div>
      )}

      {hasMultiple && (
        <div className="absolute top-4 right-4 z-10 inline-flex items-center gap-1 bg-black/75 text-white text-[10px] font-bold px-2.5 py-1 rounded-full border border-white/15 backdrop-blur-sm">
          <Images size={11} className="text-[var(--primary)]" />
          <span>{validImages.length}</span>
        </div>
      )}

      <div className="aspect-[4/3] overflow-hidden bg-neutral-800 relative">
        {currentUrl ? (
          <Image
            src={currentUrl}
            alt={title}
            fill
            unoptimized
            onError={() =>
              setFailedUrls((prev) => ({ ...prev, [currentUrl]: true }))
            }
            className={`object-cover group-hover:scale-110 transition-transform duration-700 ${
              isOutOfStock ? 'opacity-65 grayscale-[30%]' : ''
            }`}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-neutral-700">
            <div className="w-20 h-20 border-2 border-neutral-800 rounded-full flex items-center justify-center italic text-xs">
              No Image
            </div>
          </div>
        )}

        {hasMultiple ? (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[var(--primary)] hover:text-black"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[var(--primary)] hover:text-black"
            >
              <ChevronRight size={16} />
            </button>
          </>
        ) : (
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <button className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform">
              <ArrowUpRight size={20} />
            </button>
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex justify-between items-start gap-3 mb-2">
          <div className="min-w-0">
            <p className="text-[10px] text-[var(--primary)] font-bold uppercase tracking-widest mb-1">
              {brand || category || type || 'Product'}
            </p>
            <h3 className="font-bold text-lg group-hover:text-[var(--primary)] transition-colors line-clamp-1">
              {title}
            </h3>
          </div>
          <span className="font-bold text-lg text-white shrink-0">
            ${typeof price === 'number' ? price.toFixed(2) : parseFloat(price || 0).toFixed(2)}
          </span>
        </div>

        {/* Stock Badge */}
        {stockMeta && (
          <div className="mt-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider ${stockMeta.badgeClass}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${stockMeta.dotClass}`} />
              {stockMeta.label}
              {typeof stockQuantity === 'number' && !isOutOfStock && (
                <span className="opacity-85">({stockQuantity})</span>
              )}
            </span>
          </div>
        )}

        {caliber && (
          <p className="text-xs text-muted-foreground mt-2 uppercase tracking-wider font-medium">
            Caliber: {caliber}
          </p>
        )}

        {/* Available Colors */}
        {availableColors.length > 0 && (
          <div className="mt-3 space-y-1.5">
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              Colors Available
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              {availableColors.map((color) => (
                <span
                  key={color.name}
                  title={`${color.name}${color.inStock ? '' : ' (Out of Stock)'}`}
                  className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[10px] font-medium ${
                    color.inStock
                      ? 'bg-black/50 border-white/15 text-neutral-200'
                      : 'bg-black/30 border-white/5 text-neutral-500 line-through opacity-60'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-white/30 shrink-0"
                    style={{ backgroundColor: color.hex }}
                  />
                  {color.name}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-auto pt-6">
          <button
            type="button"
            className={`w-full py-3 border rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${
              isOutOfStock
                ? 'border-red-500/25 text-red-400/90 bg-red-500/5'
                : 'border-white/10 hover:bg-white hover:text-black'
            }`}
          >
            {isOutOfStock
              ? 'Currently Out of Stock'
              : ['firearms', 'merch'].includes(collection)
                ? 'See In Store For Purchase'
                : 'View Details'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
