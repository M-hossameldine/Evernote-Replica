import { Link, useNavigate } from 'react-router-dom';

import { useActiveNotes } from '@/modules/notes/_hooks/use-notes';
import { useAddNote } from '@/modules/notes/_hooks/use-add-note';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { AddNoteWrapper } from '@/components/modules/notes/add-note-wrapper';
import { NoteItem } from '@/components/modules/notes/note-item';
import { AddNoteLoading } from '@/components/modules/notes/add-note-loading';

import { MdPostAdd } from 'react-icons/md';
import { IoIosArrowForward, IoIosMore } from 'react-icons/io';

import { ROUTING_CONFIGS } from '@/libs/consts/routing.consts';
import { cn } from '@/libs/utils/cn';

type NotesWidgetProps = { className?: string };

export const NotesWidget = (props: NotesWidgetProps): React.ReactElement => {
  const { notes } = useActiveNotes();
  const navigate = useNavigate();

  const firstNote = notes?.length > 0 ? notes?.[0]?.id : 'empty';

  const { addNote, isLoading: addNoteLoading } = useAddNote();

  const notesPath = ROUTING_CONFIGS.activeNotes.pathname({ noteId: firstNote });

  return (
    <Card
      className={cn(
        'gap-0 rounded-lg py-0 text-base shadow-even-2 ring-0',
        props.className
      )}
    >
      {addNoteLoading && <AddNoteLoading />}

      <header className="flex items-center p-2">
        <Link
          to={notesPath}
          className="flex items-center rounded-sm p-1 text-neutral-800 uppercase hover:bg-neutral-100"
        >
          Notes
          <IoIosArrowForward
            size="14"
            className="mx-2 my-auto shrink-0 text-green-500"
          />
        </Link>

        <AddNoteWrapper
          variant="ghost"
          size="icon-sm"
          aria-label="New note"
          className="ml-auto rounded-sm text-neutral-600"
        >
          <MdPostAdd className="size-5" />
        </AddNoteWrapper>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label="Notes options"
              className="ml-2 rounded-sm text-neutral-500"
            >
              <IoIosMore className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => navigate(notesPath)}>
              Go to notes
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={addNote}>
              Create new note
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>

      {/* notes list */}
      <CardContent className="scrollbar-box overflow-hidden overflow-x-scroll p-3">
        <ul className="flex gap-3">
          {notes.map(note => (
            <li key={note.id} className="min-w-44 rounded-md shadow-even-1">
              <NoteItem
                note={note}
                className="p2"
                route={ROUTING_CONFIGS.homeNote.pathname({ noteId: note.id })}
              />
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

export default NotesWidget;
