import { useAddNote } from '@/modules/notes/_hooks/use-add-note';

import { Button } from '@/components/ui/button';

import { AddNoteLoading } from './add-note-loading';

type Props = Omit<React.ComponentProps<typeof Button>, 'onClick' | 'asChild'>;

/** A button that creates a note, with a full-screen spinner while it saves. */
export const AddNoteWrapper = (props: Props): React.ReactElement => {
  const { addNote, isLoading } = useAddNote();

  return (
    <>
      <Button {...props} onClick={addNote} />

      {isLoading && <AddNoteLoading />}
    </>
  );
};

export default AddNoteWrapper;
