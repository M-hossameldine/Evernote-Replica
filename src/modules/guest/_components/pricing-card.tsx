import type { PricePlanCardData } from '@/modules/guest/_constants/price-plan.consts';

import { BiCheck } from 'react-icons/bi';
import { IoIosArrowRoundBack, IoIosArrowRoundUp } from 'react-icons/io';

import { ContainedLink } from '@/components/shared/Links';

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
    <div className="w-full rounded-xl bg-neutral-100 p-4">
      <div>
        <h2 className="mb-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-2xl font-semibold uppercase tracking-widest">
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
        <p className="mb-3 mt-6 text-lg font-semibold tracking-wider">{note}</p>
        {featureList}
        <ContainedLink
          text={callToAction.text}
          route={callToAction.route}
          className="mt-4 w-full bg-green-500 text-center font-semibold text-white hover:bg-green-450"
        />
      </div>
    </div>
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
