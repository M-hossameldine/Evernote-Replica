import { useId } from 'react';
import { Link } from 'react-router-dom';

import { cn } from '@/libs/utils/cn';

import { Button } from '@/components/ui/button';

interface HeroSectionProps {
  title: string;
  description: string;
  className?: string;
  primeBtn: {
    text: string;
    route: string;
    isExternal?: boolean;
    className?: string;
  };
  secondaryBtns?: {
    text: string;
    route: string;
    className?: string;
  }[];
}

export const HeroSection = (props: HeroSectionProps): React.ReactElement => {
  const { title, description, className, primeBtn, secondaryBtns } = props;
  const id = useId();

  return (
    <section
      className={`container mx-auto max-w-300 px-4 text-center md:px-12 lg:px-24 ${
        className ? className : ''
      } `}
    >
      <h1 className="mt-4 mb-2 text-[clamp(2.2rem,7vw,3.5rem)] leading-[150%] font-bold">
        {title}
      </h1>
      <h5 className="mb-8 text-2xl">{description}</h5>

      {/* call to main action */}
      <Button
        asChild
        size="cta"
        className={cn('mx-auto mb-4 flex w-fit', primeBtn.className)}
      >
        {primeBtn.isExternal ? (
          <a href={primeBtn.route} target="_blank" rel="noopener noreferrer">
            {primeBtn.text}
          </a>
        ) : (
          <Link to={primeBtn.route}>{primeBtn.text}</Link>
        )}
      </Button>

      {/* optional call to extra actions */}
      <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
        {!!secondaryBtns &&
          secondaryBtns.map((btn, index) => (
            <li key={`${id}-${index}`}>
              <Button
                asChild
                variant="link"
                size="inline"
                className={cn(
                  'flex underline underline-offset-auto',
                  btn.className
                )}
              >
                <Link to={btn.route}>{btn.text}</Link>
              </Button>
            </li>
          ))}
      </ul>
    </section>
  );
};

export default HeroSection;
