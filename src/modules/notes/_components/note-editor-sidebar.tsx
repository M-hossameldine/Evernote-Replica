import { EmptyState } from '@/components/shared/EmptyState';
import type { EmptyStateProps } from '@/components/shared/EmptyState';
import NoteList from './note-list';
import NoteEditorSidebarHeader, {
  type NoteEditorSidebarHeaderProps,
} from './note-editor-sidebar-header';

import type { Note } from '@/libs/types/notes.types';

type NoteEditorSidebarProps = {
  notes: Note[];
  header: NoteEditorSidebarHeaderProps['headerData'];
  emptyStateProps: EmptyStateProps;
};

const NoteEditorSidebar = (
  props: NoteEditorSidebarProps
): React.ReactElement => {
  const { notes, header, emptyStateProps } = props;

  return (
    <div className="flex h-screen min-w-[18rem] max-w-[24rem] flex-col bg-neutral-100">
      {/* sidebar header*/}
      <NoteEditorSidebarHeader notes={notes} headerData={header} />

      {/* Sidebar note list */}
      {notes?.length > 0 ? (
        <NoteList notes={notes} />
      ) : (
        <EmptyState {...emptyStateProps} />
      )}
    </div>
  );
};

export default NoteEditorSidebar;
