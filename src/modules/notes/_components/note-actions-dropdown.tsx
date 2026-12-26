import { useRef, useState } from 'react';

import {
  useMoveNoteToTrashMutation,
  useRestoreNoteMutation,
  useDeleteNotePermanentlyMutation,
} from '@/libs/apis/notes.apis';

import { ConfirmDialog } from '@/components/shared/confirm-dialog';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import { IoIosMore } from 'react-icons/io';

const itemClassName = 'py-1 font-normal';

export type NoteActionsDropdownProps = {
  noteId: string;
  isTrashItem: boolean;
  /** Runs before trash / restore / delete, e.g. to save pending edits. */
  onBeforeAction?: () => Promise<unknown>;
};

export const NoteActionsDropdown = ({
  noteId,
  isTrashItem,
  onBeforeAction,
}: NoteActionsDropdownProps) => {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [moveNoteToTrash] = useMoveNoteToTrashMutation();
  const [restoreNote] = useRestoreNoteMutation();
  const [deleteNotePermanently] = useDeleteNotePermanentlyMutation();

  // The note stays open: the editor reads its new `status` from the cache.
  const moveToTrashHandler = async () => {
    // Save pending edits first: a trashed note can't be updated.
    await onBeforeAction?.();
    moveNoteToTrash({ extraParams: { noteId } });
  };

  const restoreNoteHandler = async () => {
    await onBeforeAction?.();
    restoreNote({ extraParams: { noteId } });
  };

  const deleteNotePermanentlyHandler = async () => {
    await onBeforeAction?.();
    deleteNotePermanently({ extraParams: { noteId } });
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            ref={triggerRef}
            variant="ghost"
            size="icon-sm"
            aria-label="Note actions"
            className="-mx-1 rounded-sm text-neutral-500 hover:bg-neutral-200"
          >
            <IoIosMore className="size-5" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="px-2">
          {isTrashItem ? (
            <>
              <DropdownMenuItem
                className={itemClassName}
                onSelect={restoreNoteHandler}
              >
                Restore note
              </DropdownMenuItem>
              <DropdownMenuItem
                className={itemClassName}
                onSelect={() => setIsConfirmingDelete(true)}
              >
                Delete permanently
              </DropdownMenuItem>
            </>
          ) : (
            <DropdownMenuItem
              className={itemClassName}
              onSelect={moveToTrashHandler}
            >
              Move To Trash
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Outside the menu, which unmounts its content when it closes. */}
      <ConfirmDialog
        open={isConfirmingDelete}
        onOpenChange={setIsConfirmingDelete}
        returnFocusRef={triggerRef}
        title="Delete note permanently?"
        description="You won't be able to restore it."
        confirmText="Delete"
        onConfirm={deleteNotePermanentlyHandler}
      />
    </>
  );
};
