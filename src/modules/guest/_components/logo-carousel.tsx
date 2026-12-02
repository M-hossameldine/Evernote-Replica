import { useState } from 'react';
import Slider from 'react-slick';

import 'slick-carousel/slick/slick-theme.css';
import 'slick-carousel/slick/slick.css';

import TestimonialCard from '@/components/shared/Cards/TestimonialCard';

import { TestimonialCarouselData } from '../_constants/testimonial-carousel.consts';

// some logos are wider than others; cap them so the track looks balanced
const LOGO_MAX_WIDTH: Record<string, string> = {
  'Inc. Magazine': 'max-w-[5.6rem]',
  Forbes: 'max-w-[7rem]',
};

interface LogoCarouselProps {
  className?: string;
  trackSettings: object;
  viewSettings?: object;
}

const LogoCarousel = (props: LogoCarouselProps): React.ReactElement => {
  const { className, trackSettings } = props;
  const [nav1, setNav1] = useState<Slider | null>(null);
  const [nav2, setNav2] = useState<Slider | null>(null);

  return (
    <div className={className ? className : ''}>
      {/* View Slider */}
      <div className="mx-auto max-w-[925px] text-center">
        <Slider asNavFor={nav2!} ref={slider1 => setNav1(slider1)}>
          {TestimonialCarouselData.map((testimonial, index) => (
            <TestimonialCard
              key={index + testimonial.reviewer}
              review={testimonial.review}
              reviewer={testimonial.reviewer}
              logo={testimonial.logo}
              altText={testimonial.altText}
            />
          ))}
        </Slider>
      </div>
      {/* Logo Track Slider */}
      {/* .slick-* elements are rendered by react-slick, so they're styled from here */}
      <div className="mt-12 [&_.slick-slide.slick-active.slick-current]:opacity-100 [&_.slick-slide]:opacity-25 [&_.slick-slide]:transition-all [&_.slick-slide]:duration-100 [&_.slick-slide]:ease-out [&_.slick-track]:flex [&_.slick-track]:items-center">
        <Slider
          asNavFor={nav1!}
          ref={slider2 => setNav2(slider2)}
          {...trackSettings}
        >
          {TestimonialCarouselData.map((testimonial, index) => (
            <div
              key={index + testimonial.altText}
              className={`logo mx-auto !block max-h-full w-full max-w-[150px] cursor-pointer px-[1vw]`}
            >
              <img
                className={`mx-auto block w-full ${LOGO_MAX_WIDTH[testimonial.altText] ?? ''}`}
                src={testimonial.logo}
                alt={testimonial.altText}
              />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default LogoCarousel;
