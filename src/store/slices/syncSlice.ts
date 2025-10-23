import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SyncState } from '../../types';

const initialState: SyncState = {
  pendingChanges: [],
};

const syncSlice = createSlice({
  name: 'sync',
  initialState,
  reducers: {
    setLastSyncTimestamp: (state, action: PayloadAction<number>) => {
      state.lastSyncTimestamp = action.payload;
    },
    addPendingChange: (state, action: PayloadAction<any>) => {
      state.pendingChanges.push(action.payload);
    },
    clearPendingChanges: (state) => {
      state.pendingChanges = [];
    },
  },
});

export const {
  setLastSyncTimestamp,
  addPendingChange,
  clearPendingChanges,
} = syncSlice.actions;

export default syncSlice.reducer;
