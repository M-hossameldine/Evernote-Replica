import type { PricePlanCardData } from '@/modules/guest/_constants/price-plan.consts';

import { Link } from 'react-router-dom';

import { BiCheck } from 'react-icons/bi';
import { IoIosArrowRoundBack, IoIosArrowRoundUp } from 'react-icons/io';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

type PricingPlanProps = {
  cardData: PricePlanCardData;
  index: number;
};

export const PriceCard = (props: PricingPlanProps): React.ReactElement => {
  const { title, price, note, features, callToAction } = props.cardData;
  const { index: cardIndex } = props;

  const featureList = (
    <ul>
      {features.map((feature, featureIndex) => (
        <li
          key={featureIndex}
          className="mb-2 flex items-start font-normal tracking-tight"
        >
          <span
            className={`mr-2 inline-flex shrink-0 items-center justify-center text-green-600`}
          >
            {cardIndex !== 0 && featureIndex === 0 ? (
              <FeatureArrowIcon />
            ) : (
              <BiCheck size="28" />
            )}
          </span>
          <p>{feature.text}</p>
        </li>
      ))}
    </ul>
  );

  return (
    <Card className="w-full bg-neutral-100 text-base ring-0">
      <CardContent>
        <h2 className="mb-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-2xl font-semibold tracking-widest uppercase">
              {title}
            </h3>
          </div>
          <div className="flex items-end text-3xl leading-none font-bold lg:text-4xl lg:leading-10">
            ${price}
            {+price > 0 && (
              <span className="ml-1 text-base font-semibold uppercase">
                / month
              </span>
            )}
          </div>
        </h2>
        <p className="mt-6 mb-3 text-lg font-semibold tracking-wider">{note}</p>
        {featureList}
        <Button asChild size="cta" className="mt-4 flex w-full">
          <Link to={callToAction.route}>{callToAction.text}</Link>
        </Button>
      </CardContent>
    </Card>
  );
};

const FeatureArrowIcon: React.FC = () => {
  return (
    <>
      <IoIosArrowRoundUp className="text-green-600 md:hidden" size="28" />
      <IoIosArrowRoundBack
        className="hidden text-green-600 md:block"
        size="28"
      />
    </>
  );
};
