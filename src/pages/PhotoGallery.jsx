import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import axios from "axios";

// If you use TailwindCSS 3+, add class 'columns-lg:3 columns-md:2 columns-1 gap-6' or similar, and break-after/inside utilities.
// Otherwise, add @tailwindcss/typography plugin for `columns` (optional, not required for the effect!!)

const API = "http://localhost:5000/api/v1/gallery";

// Define category tabs
const CATEGORY_TABS = [
  { label: "All", value: "ALL" },
  { label: "Installation", value: "INSTALLATION" },
  { label: "Maintenance", value: "MAINTENANCE" },
  { label: "Networking", value: "NETWORKING" },
  { label: "AMC", value: "AMC" },
  { label: "Celebrations", value: "CELEBRATIONS" },
  { label: "Workplace", value: "WORKPLACE" },
];

// Utility: get image counts per category
function getImageCountByCategory(galleries) {
  const countObj = {};
  for (const tab of CATEGORY_TABS) {
    if (tab.value === "ALL") {
      countObj.ALL = galleries.reduce((sum, gal) => sum + (gal.images ? gal.images.length : 0), 0);
    } else {
      countObj[tab.value] = galleries
        .filter((g) => g.category === tab.value)
        .reduce((sum, g) => sum + (g.images ? g.images.length : 0), 0);
    }
  }
  return countObj;
}

// Skeleton for loading state
function SkeletonCard() {
  return (
    <div className="mb-6 rounded-xl bg-slate-200 dark:bg-neutral-800 w-full break-inside-avoid overflow-hidden animate-pulse shadow flex flex-col">
      <div className="aspect-[4/5] w-full bg-slate-300 dark:bg-neutral-700" />
      <div className="px-4 py-3 space-y-2">
        <div className="h-3 w-2/3 rounded bg-slate-300 dark:bg-neutral-700" />
        <div className="h-2 w-1/3 rounded bg-slate-300 dark:bg-neutral-700" />
      </div>
    </div>
  );
}

// Individual Image Card (Masonry block)
function MasonryCard({ imgObj, idx, onClick }) {
  // imgObj: { url, title, category }
  return (
    <div
      tabIndex={0}
      role="button"
      className="group relative w-full mb-6 overflow-hidden rounded-xl shadow-md break-inside-avoid bg-white dark:bg-neutral-900/60 cursor-pointer transition"
      onClick={() => onClick(idx)}
      onKeyDown={e => { if (e.key === "Enter" || e.key === " ") onClick(idx); }}
    >
      {/* Image */}
      <img
        src={imgObj.url}
        alt={imgObj.title}
        className="w-full h-auto block object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04] group-hover:shadow-xl"
        loading="lazy"
        draggable={false}
        style={{ background: "#ECECEC" }}
      />
      {/* Overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-xl" />
      <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="flex flex-col items-start gap-1">
          <span className="text-white text-base font-semibold truncate drop-shadow-lg">{imgObj.title}</span>
          <span className="inline-block text-xs bg-white/80 text-slate-700 font-bold uppercase tracking-wider rounded px-2 py-0.5 shadow">{imgObj.category?.charAt(0) + imgObj.category?.slice(1).toLowerCase()}</span>
        </div>
      </div>
    </div>
  );
}

// Fullscreen Lightbox Modal
function LightboxModal({
  open, image, idx, total, onClose, onPrev, onNext,
}) {
  const overlayRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    function handleKey(e) {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onPrev();
      else if (e.key === "ArrowRight") onNext();
    }
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose, onPrev, onNext]);

  function handleOverlayClick(e) {
    if (e.target === overlayRef.current) {
      onClose();
    }
  }

  if (!open) return null;
  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fadeIn"
      tabIndex={-1}
      aria-modal="true"
      onClick={handleOverlayClick}
    >
      <div className="relative flex flex-col items-center w-full max-w-5xl mx-auto rounded-xl shadow-2xl bg-white dark:bg-neutral-900/95 animate-zoomIn px-4 pt-10 pb-3">
        {/* Close Button */}
        <button
          className="absolute top-5 right-4 text-slate-600 dark:text-slate-200 bg-white/80 dark:bg-neutral-800/80 hover:bg-rose-50 dark:hover:bg-rose-800 focus:outline-none transition rounded-full p-2 shadow-lg"
          aria-label="Close"
          onClick={onClose}
        >
          <svg width={26} height={26} viewBox="0 0 20 20" fill="none"><path d="M6 6l8 8M14 6l-8 8" stroke="#e11d48" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>
        {/* Prev */}
        <button
          aria-label="Previous"
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-neutral-800/80 hover:bg-white dark:hover:bg-neutral-700 border border-slate-200 dark:border-neutral-700 shadow px-2 py-2 rounded-full transition"
          onClick={e => { e.stopPropagation(); onPrev(); }}
        >
          <svg width={32} height={32} viewBox="0 0 28 28" fill="none"><path d="M18 6l-8 8 8 8" stroke="#5a6875" strokeWidth="2.5" /></svg>
        </button>
        {/* Next */}
        <button
          aria-label="Next"
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-neutral-800/80 hover:bg-white dark:hover:bg-neutral-700 border border-slate-200 dark:border-neutral-700 shadow px-2 py-2 rounded-full transition"
          onClick={e => { e.stopPropagation(); onNext(); }}
        >
          <svg width={32} height={32} viewBox="0 0 28 28" fill="none"><path d="M10 6l8 8-8 8" stroke="#5a6875" strokeWidth="2.5" /></svg>
        </button>
        {/* Image and Info */}
        <div className="w-full flex flex-col items-center select-none">
          <img
            src={image.url}
            alt={image.title}
            loading="eager"
            className="max-h-[74vh] w-auto max-w-full rounded-lg object-contain shadow-2xl bg-white dark:bg-neutral-800"
            style={{}}
            draggable={false}
          />
          <div className="mt-4 text-center flex flex-col items-center space-y-1 w-full">
            <span className="text-xl font-bold text-slate-900 dark:text-white">{image.title}</span>
            <span className="inline-block text-xs font-bold uppercase tracking-wider bg-rose-50 text-rose-700 border border-rose-200 rounded px-3 py-1 shadow">{image.category?.charAt(0) + image.category?.slice(1).toLowerCase()}</span>
            <div className="mt-0.5 text-xs text-slate-400 dark:text-neutral-400">
              Image {idx + 1} of {total}
            </div>
          </div>
        </div>
      </div>
      {/* Animations */}
      <style>
        {`
          @keyframes fadeIn { from{ opacity:0;} to{opacity:1;} }
          .animate-fadeIn { animation: fadeIn 0.18s cubic-bezier(0.4,1,0.2,1); }
          @keyframes zoomIn { 0%{transform:scale(.92);opacity:0.7;} 100%{transform:scale(1);opacity:1;} }
          .animate-zoomIn { animation: zoomIn 0.21s cubic-bezier(0.4,1,0.2,1); }
        `}
      </style>
    </div>
  );
}

const PhotoGallery = () => {
  const [galleries, setGalleries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedIdx, setSelectedIdx] = useState(null);

  // Fetch and flatten images for the gallery
  useEffect(() => {
    let mounted = true;
    setLoading(true);
    axios.get(API)
      .then((res) => mounted && setGalleries(res.data.data || []))
      .catch((err) => {})
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  // Flatten and filter images according to category
  const allImages = useMemo(() => {
    if (!galleries) return [];
    const arr = [];
    for (const gal of galleries) {
      if (Array.isArray(gal.images)) {
        for (const imgObj of gal.images) {
          arr.push({
            url: imgObj?.image?.url,
            _gallery: gal,
            title: gal.title,
            category: gal.category,
          });
        }
      }
    }
    return arr;
  }, [galleries]);

  const filteredImages = useMemo(() => {
    if (selectedCategory === "ALL") return allImages;
    return allImages.filter(img => img.category === selectedCategory);
  }, [allImages, selectedCategory]);

  // Prepare image counts for category tabs
  const imageCountByCategory = useMemo(() => getImageCountByCategory(galleries), [galleries]);

  // Lightbox logic
  const handleOpenLightbox = useCallback((idx) => {
    setSelectedIdx(idx);
  }, []);
  const handleCloseLightbox = useCallback(() => {
    setSelectedIdx(null);
  }, []);
  const handlePrev = useCallback(() => {
    setSelectedIdx((idx) => (idx == null ? null : ((idx + filteredImages.length - 1) % filteredImages.length)));
  }, [filteredImages]);
  const handleNext = useCallback(() => {
    setSelectedIdx((idx) => (idx == null ? null : ((idx + 1) % filteredImages.length)));
  }, [filteredImages]);

  // Category tab highlight colors
  const COLORS = [
    "from-pink-300 to-purple-300",
    "from-green-200 to-teal-200",
    "from-yellow-200 to-orange-200",
    "from-blue-200 to-cyan-300",
    "from-red-100 to-pink-200",
    "from-indigo-100 to-blue-200",
    "from-emerald-100 to-lime-200",
  ];

  return (
    <div className="min-h-screen w-full dark:bg-neutral-950 bg-gradient-to-br from-slate-50 via-white to-slate-200/60 dark:from-neutral-900 dark:via-zinc-900 dark:to-black/90 pb-10">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 pt-8 pb-10">
        {/* Header */}
        <div className="flex items-center gap-4 mb-10 md:mb-14">
          <div className="rounded-full bg-gradient-to-tl from-rose-600 via-rose-400 to-cyan-500 p-1.5 shadow-lg">
            <svg width={40} height={40} viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="18" r="18" fill="white" />
              <path d="M8 26L15.6 15.2C16.4 14 18 14 18.8 15.2L24 23L27 19L32 26" stroke="#e11d48" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="12" cy="13" r="2.1" fill="#06b6d4" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white leading-snug tracking-tight">Photo Gallery</h1>
            <span className="text-xs text-slate-400 tracking-wide uppercase font-semibold">Memories | Projects | Teamwork</span>
          </div>
        </div>
        {/* Tabs */}
        <div className="flex flex-wrap gap-3 mb-10">
          {CATEGORY_TABS.map((tab, i) => (
            <button
              key={tab.value}
              className={`px-5 py-1.5 rounded-2xl font-bold shadow transition-all border-2 border-transparent flex items-center text-sm ring-0 focus:outline-none
                ${
                  selectedCategory === tab.value
                    ? `bg-gradient-to-r ${COLORS[i % COLORS.length]} text-slate-900 border-rose-500 scale-[1.05] shadow-lg`
                    : `bg-white dark:bg-neutral-800/80 text-slate-600 dark:text-neutral-300 hover:border-rose-400 hover:scale-[1.03]`
                }
              `}
              onClick={() => setSelectedCategory(tab.value)}
            >
              {tab.label}
              <span className="ml-2 rounded bg-slate-100 dark:bg-neutral-800 px-2 py-0.5 text-xs font-medium shadow border border-slate-200 dark:border-neutral-700 text-slate-500 dark:text-neutral-400">
                {imageCountByCategory[tab.value] || 0}
              </span>
            </button>
          ))}
        </div>
        {/* Gallery Masonry Grid */}
        <div>
          {loading ? (
            // Skeleton Masonry
            <div className="columns-1 sm:columns-2 md:columns-3 gap-6">
              {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : filteredImages.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 opacity-70">
              <svg width={56} height={56} viewBox="0 0 48 48" fill="none" className="mb-4">
                <rect width="48" height="48" rx="24" fill="#e0e7ef"/>
                <path d="M9 34L17.2 22.6C18.1 21.4 20 21.4 20.9 22.6L29 33M25 28L29 22L39 34" stroke="#e11d48" strokeWidth="1.6"/>
                <circle cx="15.5" cy="18.5" r="1.3" fill="#0ea5e9" />
              </svg>
              <div className="text-lg font-semibold text-slate-400">No images found in this category.</div>
            </div>
          ) : (
            <div
              className="mx-auto columns-1 sm:columns-2 md:columns-3 gap-6"
              style={{ columnGap: "1.5rem" }}
            >
              {filteredImages.map((img, idx) => (
                <MasonryCard
                  key={idx + "-" + img.url}
                  imgObj={img}
                  idx={idx}
                  onClick={handleOpenLightbox}
                />
              ))}
            </div>
          )}
        </div>
        {/* Lightbox */}
        <LightboxModal
          open={selectedIdx !== null && filteredImages[selectedIdx]}
          image={filteredImages[selectedIdx] || {}}
          idx={selectedIdx ?? 0}
          total={filteredImages.length}
          onClose={handleCloseLightbox}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </div>
      {/* Animations for fadeIn/zoomIn */}
      <style>
        {`
          @keyframes fadeIn { from{ opacity:0;} to{opacity:1;} }
          .animate-fadeIn { animation: fadeIn 0.16s cubic-bezier(0.4,1,0.2,1); }
          @keyframes zoomIn { 0%{transform:scale(.94);opacity:0.7;} 100%{transform:scale(1);opacity:1;} }
          .animate-zoomIn { animation: zoomIn 0.19s cubic-bezier(0.4,1,0.2,1);}
        `}
      </style>
    </div>
  );
};

export default PhotoGallery;