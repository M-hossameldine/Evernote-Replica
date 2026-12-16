import { useNavigate } from 'react-router-dom';

import { useAddNoteMutation } from '@/libs/apis/notes.apis';
import { ROUTING_CONFIGS } from '@/libs/consts/routing.consts';

export const useAddNote = () => {
  const navigate = useNavigate();
  const [addNoteMutation, { isLoading }] = useAddNoteMutation();

  const addNote = () => {
    addNoteMutation({
      // Timestamps are set by the server.
      payload: { title: '', text: '' },
      onSuccess: note => {
        navigate(ROUTING_CONFIGS.activeNotes.pathname({ noteId: note.id }));
      },
    });
  };

  return {
    addNote,
    isLoading,
  };
};
