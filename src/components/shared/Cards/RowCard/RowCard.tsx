import type { IconType } from 'react-icons';
import { Link } from 'react-router-dom';

import { Button } from '@/components/ui/button';

interface RowCardProps {
  cardImg: { img: string; altText: string };
  header: string;
  description: string;
  cardIcon?: { img: string; altText: string };
  callToAction: {
    text: string;
    route: string;
    icon: {
      Icon: IconType;
      iconStyle?: string;
    };
  };
  reverseDir?: boolean; // decide the card content direction style, if true the flex row direction will be reverse
  className?: string;
}

const RowCard = (props: RowCardProps): React.ReactElement => {
  const {
    cardImg,
    header,
    description,
    cardIcon,
    callToAction,
    reverseDir,
    className,
  } = props;
  const cardDirectionStyle = reverseDir ? 'sm:flex-row' : 'sm:flex-row-reverse';

  return (
    <div
      className={`flex flex-col justify-between ${cardDirectionStyle} overflow-hidden ${className}`}
    >
      <div className="mx-auto mb-8 max-w-md sm:mx-0 sm:mb-0 sm:max-w-[calc(50%-3rem)]">
        <img
          className="mx-auto block max-h-88 max-w-full"
          src={cardImg.img}
          alt={cardImg.altText}
        />
      </div>
      <div className="flex flex-1 flex-col justify-center sm:max-w-[calc(50%-3rem)]">
        {cardIcon && (
          <img
            className="mb-5 hidden max-w-16 sm:block"
            src={cardIcon.img}
            alt={cardIcon.altText}
          />
        )}
        <div className="mb-4 max-w-md sm:mb-5 sm:max-w-none">
          <p className="text-2xl font-semibold sm:text-4xl">{header}</p>
          <p className="mt-3 text-lg sm:mt-5 sm:text-2xl">{description}</p>
        </div>

        <Button
          asChild
          variant="link"
          size="inline"
          className="self-start font-bold tracking-wider uppercase hover:text-primary-hover"
        >
          <Link to={callToAction.route}>
            {callToAction.text}
            <callToAction.icon.Icon className="mt-1" />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default RowCard;
