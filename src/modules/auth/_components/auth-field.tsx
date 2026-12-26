import { Controller } from 'react-hook-form';
import type { Control, FieldPath, FieldValues } from 'react-hook-form';

import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

type AuthFieldProps<TValues extends FieldValues> = {
  control: Control<TValues>;
  name: FieldPath<TValues>;
  /** Shown as the placeholder; screen readers get it as the label. */
  label: string;
  type: 'text' | 'email' | 'password';
  autoComplete: string;
  /** Runs when the user edits the field. */
  onEdit?: () => void;
};

/** A text input of the auth form with its error message under it. */
export const AuthField = <TValues extends FieldValues>({
  control,
  name,
  label,
  type,
  autoComplete,
  onEdit,
}: AuthFieldProps<TValues>) => {
  const errorId = `${name}-error`;

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid} className="gap-1">
          <FieldLabel htmlFor={name} className="sr-only">
            {label}
          </FieldLabel>
          <Input
            {...field}
            id={name}
            type={type}
            placeholder={label}
            autoComplete={autoComplete}
            aria-invalid={fieldState.invalid}
            aria-describedby={fieldState.invalid ? errorId : undefined}
            onChange={e => {
              field.onChange(e);
              onEdit?.();
            }}
          />
          <FieldError
            id={errorId}
            className="text-xs"
            errors={[fieldState.error]}
          />
        </Field>
      )}
    />
  );
};
