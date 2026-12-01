import { useTrashNotes } from '@/modules/notes/_hooks/use-notes';
import { NoteEditor } from '@/modules/notes/_components/NoteEditor/NoteEditor';
import NoteEditorSidebar from '@/modules/notes/_components/NoteEditor/NoteEditorSidebar';
import { EmptyStateIcon } from '@/components/EmptyState';

import { FaTrash } from 'react-icons/fa';

const TrashPage: React.FC = () => {
  const { notes: trashNotes } = useTrashNotes();

  return (
    <div className="flex">
      <NoteEditorSidebar
        notes={trashNotes}
        header={{ title: 'Trash', icon: FaTrash }}
        emptyStateProps={{
          icon: <EmptyStateIcon Icon={FaTrash} />,
          title: 'Your Trash is empty',
          text: "When you have notes in the trash, click '...' to restore or delete them.",
        }}
      />
      {trashNotes.length > 0 && <NoteEditor />}
    </div>
  );
};

export default TrashPage;
