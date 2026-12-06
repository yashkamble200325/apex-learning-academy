import React, { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { PublicLayout } from '../../components/layout/PublicLayout';
import { SmartImage } from '../../components/ui/SmartImage';
import { GalleryLightbox } from '../../components/ui/GalleryLightbox';
import { RevealSection } from '../../components/ui/MotionPrimitives';

const CATEGORIES = ['All', 'Campus', 'Classrooms', 'Labs', 'Library', 'Seminars'];

export const GalleryPage: React.FC = () => {
  const { state } = useAcademy();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const publishedGallery = useMemo(
    () => state.gallery.filter((item) => item.published),
    [state.gallery]
  );

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return publishedGallery;
    return publishedGallery.filter((g) => g.category === selectedCategory);
  }, [publishedGallery, selectedCategory]);

  return (
    <PublicLayout>
      <section className="bg-white border-b border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <p className="text-xs font-mono font-medium text-[#2563EB] tracking-wide mb-2">
              CAMPUS LIFE & FACILITIES
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172033]">
              Campus Gallery
            </h1>
            <p className="text-base text-[#64748B] mt-2 max-w-2xl">
              Explore our classrooms, practical science laboratories, library, and academic
              seminars. Click any photograph to open the lightbox viewer.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg w-fit">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    selectedCategory === cat
                      ? 'bg-white text-[#173B73] shadow-xs'
                      : 'text-[#64748B] hover:text-[#172033]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      <section className="py-12 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-[#64748B]">
              No published gallery items in the {selectedCategory} category.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group text-left bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-[#2563EB] hover:shadow-md transition-all duration-200 flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                    <SmartImage
                      src={item.image}
                      alt={item.title}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <span className="absolute bottom-3 right-3 p-2 rounded-lg bg-slate-900/75 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="p-5 flex-1">
                    <div className="text-xs text-[#64748B] flex items-center gap-2 mb-1">
                      <span className="font-medium text-[#2563EB]">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.date}</span>
                    </div>
                    <h2 className="text-base font-semibold text-[#172033]">{item.title}</h2>
                    <p className="text-sm text-[#64748B] mt-1.5 line-clamp-2">{item.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <GalleryLightbox
        items={filtered}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </PublicLayout>
  );
};
