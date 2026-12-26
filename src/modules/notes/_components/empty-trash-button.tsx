import { useEmptyTrashMutation } from '@/libs/apis/notes.apis';

import { ConfirmDialog } from '@/components/shared/confirm-dialog';
import { Button } from '@/components/ui/button';

const EmptyTrashButton: React.FC = () => {
  const [emptyTrash] = useEmptyTrashMutation();

  return (
    <ConfirmDialog
      title="Empty Trash?"
      description="All notes in the Trash will be deleted permanently. This can't be undone."
      confirmText="Empty Trash"
      onConfirm={() => emptyTrash({})}
      trigger={
        <Button
          variant="secondary"
          className="ml-auto h-7 bg-neutral-300 px-3 font-normal text-white hover:bg-neutral-400"
        >
          Empty Trash
        </Button>
      }
    />
  );
};

export default EmptyTrashButton;
