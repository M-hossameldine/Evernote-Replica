import { cn } from '@/libs/utils/cn';

import { Spinner } from '@/components/ui/spinner';

type ScreenLoadingProps = {
  className?: string;
};

export const ScreenLoading = ({ className }: ScreenLoadingProps) => {
  return (
    <div
      className={cn(
        'flex min-h-screen w-full items-center justify-center',
        className
      )}
    >
      <Spinner className="size-12 text-green-600" />
    </div>
  );
};
