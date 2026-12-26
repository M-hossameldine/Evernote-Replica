import { useEffect, useState } from 'react';
import Autoplay from 'embla-carousel-autoplay';

import type { CarouselApi } from '@/components/ui/carousel';

const CAROUSEL_OPTIONS = { loop: true };

/**
 * State for a looping carousel that moves on by itself. Hovering anywhere in
 * the carousel, its controls included, pauses it.
 *
 * Spread `carouselProps` on `<Carousel>`.
 */
export const useAutoplayCarousel = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [plugins] = useState(() => [
    Autoplay({
      delay: 3000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      rootNode: viewport => viewport.closest('[data-slot="carousel"]'),
      breakpoints: { '(prefers-reduced-motion: reduce)': { active: false } },
    }),
  ]);

  useEffect(() => {
    if (!api) return;

    const updateSelectedIndex = () =>
      setSelectedIndex(api.selectedScrollSnap());

    updateSelectedIndex();
    api.on('select', updateSelectedIndex).on('reInit', updateSelectedIndex);

    return () => {
      api.off('select', updateSelectedIndex).off('reInit', updateSelectedIndex);
    };
  }, [api]);

  const goToSlide = (index: number) => {
    api?.scrollTo(index);
    // Restart the countdown, so the chosen slide stays for its full time.
    api?.plugins().autoplay?.reset();
  };

  return {
    carouselProps: { opts: CAROUSEL_OPTIONS, plugins, setApi },
    selectedIndex,
    goToSlide,
  };
};
