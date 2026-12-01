import { Link, useParams } from 'react-router-dom';

import type { Note } from '@/libs/types/notes.types';

type PropsType = {
  note: Note;
  className?: string;
  route: string;
};

export const NoteItem = (props: PropsType): React.ReactElement => {
  const params = useParams();
  const { note, className, route } = props;

  const { id: noteId, text, title, createdAt } = note;

  // e.g. "Nov 24", in the user's local time zone
  const noteTimestampValue = new Date(createdAt).toLocaleDateString('default', {
    month: 'short',
    day: 'numeric',
  });

  // style
  const noteItemClasses = ` rounded-xl bg-white p-3 shadow-md block
    ${noteId === params.noteId ? 'border-2 border-neutral-300' : ''}
    ${className ? className : ''}`;

  return (
    <Link className={noteItemClasses} to={route}>
      <h3 className={'font-semibold text-neutral-700'}>
        {title?.length > 0 ? title : 'Untitled'}
      </h3>
      <p className={'h-44 overflow-hidden text-neutral-500'}>{text}</p>
      <small className={'text-neutral-500'}>{noteTimestampValue}</small>
    </Link>
  );
};

export default NoteItem;
