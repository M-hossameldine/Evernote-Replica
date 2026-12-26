import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import type { RootState } from '@/store';

interface UiSliceState {
  notification: {
    status: 'success' | 'error';
    message: JSX.Element | string;
  } | null;
}

const initialState: UiSliceState = {
  notification: null,
};

const UiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    showNotification: (
      state,
      action: PayloadAction<{
        status: 'success' | 'error';
        message: JSX.Element | string;
      }>
    ) => {
      const { status, message } = action.payload;
      state.notification = { status, message };
    },
    hideNotification: state => {
      state.notification = null;
    },
  },
});

export const { showNotification, hideNotification } = UiSlice.actions;

export const selectNotification = (state: RootState) => state.ui.notification;

export default UiSlice.reducer;
