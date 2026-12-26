import { cn } from '@/libs/utils/cn';

import { Textarea } from '@/components/ui/textarea';

type NoteTextareaProps = Omit<
  React.ComponentProps<typeof Textarea>,
  'value' | 'rows'
> & { value: string };

/**
 * A borderless textarea that grows with its text.
 *
 * An invisible copy of the text (`::after`) shares its grid cell and sets the
 * height. `field-sizing: content` would do this alone, but Firefox and the
 * older Chrome and Safari versions in our browserslist don't support it.
 */
export const NoteTextarea = ({
  className,
  value,
  ...props
}: NoteTextareaProps) => {
  return (
    <div
      data-value={value}
      className={cn(
        "grid grid-cols-1 after:invisible after:wrap-break-word after:whitespace-pre-wrap after:content-[attr(data-value)_'_'] after:[grid-area:1/1]",
        className
      )}
    >
      <Textarea
        {...props}
        rows={1}
        value={value}
        className={cn(
          'field-sizing-fixed min-h-10 resize-none overflow-hidden rounded-none border-0 p-0 [grid-area:1/1] focus-visible:ring-0',
          className
        )}
      />
    </div>
  );
};
