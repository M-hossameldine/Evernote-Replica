import { useEmptyTrashMutation } from '@/libs/apis/notes.apis';

import { Button } from '@/components/ui/button';

const EmptyTrashButton: React.FC = () => {
  const [emptyTrash] = useEmptyTrashMutation();

  const emptyTrashHandler = () => {
    emptyTrash({});
  };

  return (
    <Button
      variant="secondary"
      className="ml-auto h-7 bg-neutral-300 px-3 font-normal text-white hover:bg-neutral-400"
      onClick={emptyTrashHandler}
    >
      Empty Trash
    </Button>
  );
};

export default EmptyTrashButton;
