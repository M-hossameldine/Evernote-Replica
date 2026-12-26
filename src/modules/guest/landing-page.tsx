import { Link } from 'react-router-dom';

import { HeroSection } from './_components/hero-section';
import { PricingPlans } from './_components/pricing-plans';
import { ProductFeatures } from './_components/product-features';
import { Footer } from './_components/footer-section';
import { TestimonialSection } from './_components/testimonial-section';
import { Button } from '@/components/ui/button';
import SimpleFeatureBlock from './_components/simple-feature-block';
import { FeatureCarousel } from './_components/feature-carousel';

import TaskHeroImg from '@/modules/guest/_assets/images/task_hero_image@2x__en.png';

import { AuthMode } from '@/libs/consts/auth.consts';
import { ROUTING_CONFIGS } from '@/libs/consts/routing.consts';
import { ProductValuesData } from './_constants/product-values.consts';
import {
  FEATURE_CAROUSEL_SETTINGS,
  TESTIMONIAL_CAROUSEL_SETTINGS,
} from '@/modules/guest/_constants/carousel-settings.consts';

import { IoIosArrowRoundForward } from 'react-icons/io';

const PublicHomePage: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="wrapper mb-32 md:mb-16">
        <HeroSection
          title="Tame your work, organize your life"
          description="Remember everything and tackle any project with your notes, tasks, and schedule all in one place."
          className="mt-24"
          primeBtn={{
            text: 'Sign up for free',
            route: ROUTING_CONFIGS.auth.pathname({
              authMode: AuthMode.REGISTER,
            }),
            className: 'text-lg px-[4.5em]',
          }}
          secondaryBtns={[
            {
              text: 'Already have an account? Log in',
              route: ROUTING_CONFIGS.auth.pathname({
                authMode: AuthMode.LOGIN,
              }),
              className:
                'font-semibold text-lg text-neutral-500 hover:text-green-450',
            },
          ]}
        />

        {/* Hero Row */}
        <div className="mt-14 block flex-row items-center md:flex">
          <div>
            <img
              src={TaskHeroImg}
              alt="a loptop and mobile phone that use evernote app"
            />
          </div>

          {/* desktop features*/}
          <ul className="hidden w-60 shrink-0 flex-col gap-4 md:flex">
            {ProductValuesData.map((feature, index) => (
              <SimpleFeatureBlock
                key={index + feature.title}
                title={{
                  text: feature.title,
                  className: 'text-lg font-semibold uppercase pb-2',
                }}
                description={{ text: feature.description }}
              />
            ))}
          </ul>

          {/* Mobile Features carousel*/}
          <ul className="block md:hidden">
            <FeatureCarousel
              settings={FEATURE_CAROUSEL_SETTINGS}
              data={ProductValuesData}
            />
          </ul>
        </div>
      </div>

      {/* Testimonial Carousel */}
      <section className="bg-slate-50">
        <TestimonialSection
          className="wrapper py-16"
          trackSettings={TESTIMONIAL_CAROUSEL_SETTINGS}
        />
      </section>

      {/* Zigzag Feature Rows */}
      <ProductFeatures className="wrapper pb-12" />

      {/* Price plans section */}
      <section className="wrapper py-16">
        <div className="mb-16 text-center">
          <h2 className="mb-8 text-2xl font-bold md:text-4xl">
            Find you Evernote
          </h2>
          <p className="mb-4 text-xl">
            Whether you want to get organized, keep your personal life on track,
            or boost workplace productivity, Evernote has the right plan for
            you.
          </p>
          <Button
            asChild
            variant="link"
            size="inline"
            className="text-lg font-bold tracking-wider text-green-600 uppercase"
          >
            <Link to="">
              Compare Plans
              <IoIosArrowRoundForward className="mt-1 size-5" />
            </Link>
          </Button>
        </div>
        <PricingPlans className="flex flex-col items-start gap-8 md:flex-row md:gap-6 lg:gap-8" />
      </section>

      {/* Footer Section */}
      <Footer className="wrapper" />
    </div>
  );
};

export default PublicHomePage;
