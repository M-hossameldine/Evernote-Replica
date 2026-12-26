import { useEffect, useRef } from 'react';
import { toast } from 'sonner';
import { IoMdClose } from 'react-icons/io';
import { MdError } from 'react-icons/md';

import {
  hideNotification,
  selectNotification,
  useAppDispatch,
  useAppSelector,
} from '@/store';

import { Toaster } from '@/components/ui/sonner';

const DISPLAY_TIME = 3500;
const OFFSET = { top: 40 };

/**
 * Shows a toast whenever `showNotification` is dispatched. Only one is visible
 * at a time: a new notification replaces the current one and gets its own full
 * display time.
 */
export const NotificationToaster = () => {
  const dispatch = useAppDispatch();
  const notification = useAppSelector(selectNotification);
  const currentToastId = useRef<string | number>();

  useEffect(() => {
    if (!notification) return;

    // A new toast instead of an update: sonner doesn't give an updated toast
    // its full time back if hovering had already paused its timer.
    if (currentToastId.current !== undefined) {
      toast.dismiss(currentToastId.current);
    }
    currentToastId.current = toast[notification.status](notification.message);

    // Sonner owns the toast from here, so the store's copy is done with.
    dispatch(hideNotification());
  }, [notification, dispatch]);

  return (
    <Toaster
      // `!` beats sonner's own (unlayered) CSS, here and in `toast` below.
      // Wider than its 356px so messages fit on one line, inside the side
      // offsets on phones (its 100% overflows them), and in the app's font.
      className="w-[calc(100vw-2rem)]! font-sans! sm:w-lg!"
      position="top-center"
      offset={OFFSET}
      mobileOffset={OFFSET}
      duration={DISPLAY_TIME}
      closeButton
      icons={{
        success: null,
        error: <MdError />,
        close: <IoMdClose className="pointer-events-none text-xl" />,
      }}
      toastOptions={{
        unstyled: true,
        closeButtonAriaLabel: 'Close Notification',
        classNames: {
          toast:
            'inset-x-0 mx-auto flex w-fit! max-w-full items-stretch rounded-md text-white',
          success: 'bg-sky-700',
          error: 'bg-red-500',
          icon: 'flex shrink-0 items-start pt-3.5 ps-5 pe-1',
          content: 'flex items-center py-2 pr-5 pl-5 in-data-[type=error]:pl-1',
          closeButton:
            'order-last shrink-0 border-l border-solid border-neutral-300 px-3 py-2',
        },
      }}
    />
  );
};
