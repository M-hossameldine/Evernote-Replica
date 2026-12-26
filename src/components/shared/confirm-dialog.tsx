import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

type ConfirmDialogProps = {
  title: string;
  description: string;
  /** Label of the button that runs the action. */
  confirmText: string;
  onConfirm: () => void;
  /** The button that opens the dialog. Without it, pass `open` instead. */
  trigger?: React.ReactElement;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /**
   * Element that gets the focus when the dialog closes. Only needed without a
   * `trigger`, which gets it by default.
   */
  returnFocusRef?: React.RefObject<HTMLElement>;
};

/** Asks before running an action that can't be undone. */
export const ConfirmDialog = ({
  title,
  description,
  confirmText,
  onConfirm,
  trigger,
  open,
  onOpenChange,
  returnFocusRef,
}: ConfirmDialogProps) => {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      {trigger && <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>}

      <AlertDialogContent
        onCloseAutoFocus={() => returnFocusRef?.current?.focus()}
      >
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={onConfirm}>
            {confirmText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
