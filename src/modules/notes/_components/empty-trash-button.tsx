import { useEmptyTrashMutation } from '@/libs/apis/notes.apis';

const EmptyTrashButton: React.FC = () => {
  const [emptyTrash] = useEmptyTrashMutation();

  const emptyTrashHandler = () => {
    emptyTrash({});
  };

  return (
    <button
      className="ml-auto rounded-sm bg-neutral-300 px-3 py-1 text-sm text-white"
      onClick={emptyTrashHandler}
    >
      Empty Trash
    </button>
  );
};

export default EmptyTrashButton;
