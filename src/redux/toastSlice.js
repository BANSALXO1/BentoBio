import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  current: null,
  sequence: 0,
};

const toastSlice = createSlice({
  name: 'toast',
  initialState,
  reducers: {
    showToast: (state, action) => {
      state.sequence += 1;
      state.current = {
        id: state.sequence,
        variant: 'info',
        ...action.payload,
      };
    },
    dismissToast: (state, action) => {
      if (!state.current || (action.payload && state.current.id !== action.payload)) {
        return;
      }

      state.current = null;
    },
  },
});

export const { dismissToast, showToast } = toastSlice.actions;
export default toastSlice.reducer;
