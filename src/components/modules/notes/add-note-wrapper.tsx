import { useAddNote } from '@/modules/notes/_hooks/use-add-note';

import { AddNoteLoading } from './add-note-loading';

type Props = {
  children?: React.ReactNode;
  className?: string;
};

export const AddNoteWrapper = (props: Props): React.ReactElement => {
  const { className } = props;
  const { addNote, isLoading } = useAddNote();

  return (
    <>
      <button className={className ? className : ''} onClick={addNote}>
        {props.children}
      </button>

      {isLoading && <AddNoteLoading />}
    </>
  );
};

export default AddNoteWrapper;
