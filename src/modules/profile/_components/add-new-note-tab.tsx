import { AddNoteWrapper } from '@/components/modules/notes/add-note-wrapper';

import { BsPlus } from 'react-icons/bs';

export const AddNewNoteTab: React.FC = () => {
  return (
    <AddNoteWrapper
      aria-label="New Note"
      className="flex size-8 gap-0 overflow-hidden rounded-3xl p-0 text-base font-normal hover:bg-primary hover:opacity-90 lg:h-9 lg:w-auto lg:justify-start lg:px-2"
    >
      <BsPlus className="size-6" />
      <span className="hidden lg:block">New</span>
    </AddNoteWrapper>
  );
};

export default AddNewNoteTab;
