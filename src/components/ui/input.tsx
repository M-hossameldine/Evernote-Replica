import * as React from 'react';
import { cn } from 'cn';

/*
  Changed from the stock file:
  - forwards its ref: React 18 drops a `ref` prop, and react-hook-form needs it
    to focus invalid fields
  - the app's input look: taller, small corners, a soft shadow, gray text, and
    the same text size on all screens
*/
const Input = React.forwardRef<
  HTMLInputElement,
  React.ComponentPropsWithoutRef<'input'>
>(function Input({ className, type, ...props }, ref) {
  return (
    <input
      ref={ref}
      type={type}
      data-slot="input"
      className={cn(
        'h-10.5 w-full min-w-0 rounded-sm border border-gray-300 bg-transparent px-3 py-1 text-base text-gray-700 shadow-even-1 transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-gray-400 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40',
        className
      )}
      {...props}
    />
  );
});

export { Input };
