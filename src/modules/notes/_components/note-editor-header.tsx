import { Button } from '@/components/ui/button';

import { NoteActionsDropdown } from './note-actions-dropdown';
import type { NoteActionsDropdownProps } from './note-actions-dropdown';

export const NoteEditorHeader = ({
  noteId,
  isTrashItem,
  onBeforeAction,
}: NoteActionsDropdownProps) => {
  return (
    <header className="h-[6.2rem] border-b border-l border-neutral-300 bg-neutral-100 px-3 py-3 text-neutral-400">
      <div className="flex items-center">
        <p>{isTrashItem ? 'Trash' : ''}</p>
        <p className="ml-auto pr-6 text-sm">Only you</p>
        <Button size="lg" className="mr-2 px-4 font-normal hover:bg-green-700">
          Share
        </Button>
        <NoteActionsDropdown
          noteId={noteId}
          isTrashItem={isTrashItem}
          onBeforeAction={onBeforeAction}
        />
      </div>
      <div className=""></div>
    </header>
  );
};

export default NoteEditorHeader;
