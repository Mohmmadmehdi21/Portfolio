"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Expand, Monitor, Users } from "lucide-react";
import {
  galleryCategories,
  getSortedGalleryItems,
  type GalleryCategoryId,
  type GalleryItem,
} from "@/data/gallery";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { registerGsap } from "@/lib/animations";

type FilterValue = "all" | GalleryCategoryId;

export function PersonalGalleryClient() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const allItemsCount = useMemo(() => getSortedGalleryItems().length, []);

  const visibleItems = useMemo(() => {
    return activeFilter === "all"
      ? getSortedGalleryItems()
      : getSortedGalleryItems(activeFilter);
  }, [activeFilter]);

  const categoryCounts = useMemo(() => {
    const counts: Partial<Record<GalleryCategoryId, number>> = {};
    for (const cat of galleryCategories) {
      counts[cat.id] = getSortedGalleryItems(cat.id).length;
    }
    return counts;
  }, []);

  useEffect(() => {
    const { ScrollTrigger } = registerGsap();
    const id = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(id);
  }, [activeFilter]);

  const activeItem: GalleryItem | null =
    activeIndex !== null && visibleItems[activeIndex]
      ? visibleItems[activeIndex]
      : null;

  const openItem = useCallback(
    (itemId: string) => {
      const idx = visibleItems.findIndex((entry) => entry.id === itemId);
      if (idx !== -1) setActiveIndex(idx);
    },
    [visibleItems]
  );

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || visibleItems.length === 0) return prev;
      return (prev - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || visibleItems.length === 0) return prev;
      return (prev + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  // Keyboard navigation + body scroll lock while lightbox is open
  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const categoriesToRender =
    activeFilter === "all"
      ? galleryCategories
      : galleryCategories.filter((cat) => cat.id === activeFilter);

  const getCategoryTitle = (id: GalleryCategoryId) =>
    galleryCategories.find((cat) => cat.id === id)?.title ?? id;

  const renderPhotoCard = (item: GalleryItem, idx: number, hasSubgroup: boolean) => {
    const HeadingTag = hasSubgroup ? "h4" : "h3";
    return (
      <ScrollReveal
        key={item.id}
        delay={Math.min(idx * 0.05, 0.2)}
        className="break-inside-avoid"
      >
        <figure className="group overflow-hidden rounded-3xl border border-[rgba(139,92,246,0.25)] bg-[#10101A]/90 transition hover:border-[#C4B5FD]/60">
          <button
            type="button"
            onClick={() => openItem(item.id)}
            className="relative block w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A78BFA] cursor-pointer"
            aria-label={`Open ${item.title} in full-screen lightbox`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              sizes="(max-width: 767px) 100vw, 50vw"
              loading="lazy"
              decoding="async"
              unoptimized
              className="h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#080810]/65 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#C4B5FD]/50 bg-[#080810]/85 px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-white backdrop-blur-md">
                <Expand className="h-3 w-3 text-[#C4B5FD]" />
                View Full
              </span>
            </div>
          </button>

          <figcaption className="space-y-1.5 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <HeadingTag className="font-display text-lg font-semibold text-white">
                {item.title}
              </HeadingTag>
              {item.subgroup ? (
                <span className="font-mono-tech rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-2.5 py-0.5 text-xs uppercase tracking-[0.16em] text-[#C4B5FD]">
                  {item.subgroup === "online" ? "Online" : "Offline"}
                </span>
              ) : item.date ? (
                <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#A78BFA]">
                  {item.date}
                </span>
              ) : null}
            </div>
            <p className="text-sm leading-relaxed text-[#A1A1AA]">{item.caption}</p>
          </figcaption>
        </figure>
      </ScrollReveal>
    );
  };

  return (
    <>
      {/* Category Filters */}
      <div
        role="tablist"
        aria-label="Filter gallery by category"
        className="mt-10 flex flex-wrap gap-2.5"
      >
        <button
          role="tab"
          aria-selected={activeFilter === "all"}
          type="button"
          onClick={() => {
            setActiveIndex(null);
            setActiveFilter("all");
          }}
          className={`font-mono-tech rounded-full border px-4 py-2 text-xs uppercase tracking-[0.16em] transition cursor-pointer ${
            activeFilter === "all"
              ? "border-[#C4B5FD] bg-[var(--accent-solid)] text-white shadow-[0_0_20px_rgba(124,58,237,0.48)]"
              : "border-[rgba(139,92,246,0.28)] bg-[#141421] text-[#A1A1AA] hover:border-[#A78BFA] hover:text-white"
          }`}
        >
          All Moments ({allItemsCount})
        </button>

        {galleryCategories.map((cat) => {
          const count = categoryCounts[cat.id] ?? 0;
          const selected = activeFilter === cat.id;
          return (
            <button
              key={cat.id}
              role="tab"
              aria-selected={selected}
              type="button"
              onClick={() => {
                setActiveIndex(null);
                setActiveFilter(cat.id);
              }}
              className={`font-mono-tech rounded-full border px-4 py-2 text-xs uppercase tracking-[0.16em] transition cursor-pointer ${
                selected
                  ? "border-[#C4B5FD] bg-[var(--accent-solid)] text-white shadow-[0_0_20px_rgba(124,58,237,0.48)]"
                  : "border-[rgba(139,92,246,0.28)] bg-[#141421] text-[#A1A1AA] hover:border-[#A78BFA] hover:text-white"
              }`}
            >
              {cat.title} ({count})
            </button>
          );
        })}
      </div>

      {/* Category-Based Editorial Masonry Sections */}
      <div className="mt-14 space-y-24">
        {categoriesToRender.map((category) => {
          const items = getSortedGalleryItems(category.id);
          if (items.length === 0) return null;

          return (
            <section
              key={category.id}
              aria-labelledby={`gallery-cat-${category.id}`}
              className="space-y-8"
            >
              <div className="space-y-5 border-b border-white/10 pb-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#A78BFA]">
                      {category.eyebrow
                        ? `${category.index} / ${category.eyebrow}`
                        : `Category ${category.index}`}
                    </p>
                    <h2
                      id={`gallery-cat-${category.id}`}
                      className="font-display mt-2 text-2xl font-bold uppercase tracking-[-0.02em] text-white sm:text-4xl"
                    >
                      {category.title}
                    </h2>
                    {category.subtitle ? (
                      <p className="mt-2 text-sm font-medium text-[#C4B5FD] sm:text-base">
                        {category.subtitle}
                      </p>
                    ) : null}
                  </div>
                  <p className="max-w-lg text-sm leading-relaxed text-[#A1A1AA] sm:text-right">
                    {category.description}
                  </p>
                </div>

                {category.meta && category.meta.length > 0 ? (
                  <div className="flex flex-wrap gap-3">
                    {category.meta.map((entry) => (
                      <div
                        key={entry.label}
                        className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#141421] px-4 py-1.5"
                      >
                        <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#A1A1AA]">
                          {entry.label}:
                        </span>
                        <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.16em] text-[#C4B5FD]">
                          {entry.value}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>

              {category.subgroups && category.subgroups.length > 0 ? (
                <div className="space-y-14">
                  {category.subgroups.map((subgroup) => {
                    const groupItems = items.filter((item) => item.subgroup === subgroup.id);
                    if (groupItems.length === 0) return null;
                    const Icon = subgroup.id === "online" ? Monitor : Users;

                    return (
                      <div key={subgroup.id} className="space-y-6">
                        <div className="flex flex-col gap-2 rounded-2xl border border-[rgba(139,92,246,0.22)] bg-[#10101A]/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-center gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                              <Icon className="h-4 w-4" />
                            </span>
                            <div>
                              <h3 className="font-display text-lg font-bold uppercase tracking-[0.04em] text-white">
                                {subgroup.title}
                              </h3>
                              <p className="text-sm text-[#A1A1AA]">{subgroup.description}</p>
                            </div>
                          </div>
                          <span className="font-mono-tech self-start rounded-full border border-white/10 bg-[#080810] px-3 py-1 text-xs uppercase tracking-[0.18em] text-[#C4B5FD] sm:self-center">
                            {groupItems.length} Photos
                          </span>
                        </div>

                        <div className="columns-1 gap-6 space-y-6 md:columns-2">
                          {groupItems.map((item, idx) => renderPhotoCard(item, idx, true))}
                        </div>
                      </div>
                    );
                  })}

                  <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#A1A1AA]/75">
                    Privacy note: Participant names and meeting identifiers in online screenshots are obscured.
                  </p>
                </div>
              ) : (
                <div className="columns-1 gap-6 space-y-6 md:columns-2">
                  {items.map((item, idx) => renderPhotoCard(item, idx, false))}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Full-Screen Lightbox */}
      {activeItem && activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-[110] flex flex-col justify-between bg-[#06060C]/96 p-4 backdrop-blur-2xl sm:p-6"
          onClick={closeLightbox}
        >
          {/* Top bar */}
          <div
            className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#A78BFA]">
                {getCategoryTitle(activeItem.category)}
                {activeItem.subgroup
                  ? ` · ${activeItem.subgroup === "online" ? "Online Session" : "Offline Session"}`
                  : ""}{" "}
                · {activeIndex + 1} / {visibleItems.length}
              </p>
              <p className="font-display truncate text-lg font-semibold text-white sm:text-xl">
                {activeItem.title}
              </p>
            </div>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#8B5CF6]/45 bg-[#141421] text-white transition hover:border-[#C4B5FD] hover:bg-[#8B5CF6]/25 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Center image with prev / next controls */}
          <div
            className="relative mx-auto my-4 flex w-full max-w-6xl flex-1 items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {visibleItems.length > 1 ? (
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photograph"
                className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#8B5CF6]/45 bg-[#0E0E18]/90 text-white transition hover:border-[#C4B5FD] hover:bg-[var(--accent-solid)] sm:left-4 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            ) : null}

            <Image
              src={activeItem.src}
              alt={activeItem.alt}
              width={activeItem.width}
              height={activeItem.height}
              sizes="90vw"
              unoptimized
              className="max-h-[72vh] w-auto max-w-full rounded-2xl border border-[#8B5CF6]/30 object-contain shadow-[0_0_60px_rgba(139,92,246,0.2)]"
            />

            {visibleItems.length > 1 ? (
              <button
                type="button"
                onClick={showNext}
                aria-label="Next photograph"
                className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#8B5CF6]/45 bg-[#0E0E18]/90 text-white transition hover:border-[#C4B5FD] hover:bg-[var(--accent-solid)] sm:right-4 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            ) : null}
          </div>

          {/* Caption bar */}
          <div
            className="mx-auto flex w-full max-w-4xl flex-col items-center justify-between gap-2 border-t border-white/10 pt-4 text-center sm:flex-row sm:text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm text-[#D4D4D8]">{activeItem.caption}</p>
            <span className="font-mono-tech shrink-0 text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
              ← / → Navigate · Esc Close
            </span>
          </div>
        </div>
      ) : null}
    </>
  );
}
