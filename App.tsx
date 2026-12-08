
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './AboutSection';
import { ContactSection } from './ContactSection';
import { Footer } from './Footer';
import { GallerySection } from './GallerySection';
import { Hero } from './Hero';
import { MenuSection } from './MenuSection';
import { Navbar } from './Navbar';
import { OwnerInboxModal } from './OwnerInboxModal';
import { SpecialsSection } from './SpecialsSection';
import { MenuCategoryId } from './cafeData';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId | 'all'>('all');
  const [ownerInboxOpen, setOwnerInboxOpen] = useState(false);

  const handleExploreCategory = (category: MenuCategoryId) => {
    setActiveCategory(category);
    const menuEl = document.getElementById('menu');

    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#231710]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <MenuSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
        <SpecialsSection onExploreCategory={handleExploreCategory} />
        <GallerySection />
        <ContactSection onOpenOwnerInbox={() => setOwnerInboxOpen(true)} />
      </main>
      <Footer onOpenOwnerInbox={() => setOwnerInboxOpen(true)} />
      <OwnerInboxModal
        isOpen={ownerInboxOpen}
        onClose={() => setOwnerInboxOpen(false)}
      />
    </div>
  );
}
