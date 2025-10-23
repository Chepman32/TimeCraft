import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IAPState } from '../../types';

const initialState: IAPState = {
  isPremium: false,
  purchasedFeatures: [],
};

const iapSlice = createSlice({
  name: 'iap',
  initialState,
  reducers: {
    setPremium: (state, action: PayloadAction<boolean>) => {
      state.isPremium = action.payload;
    },
    addPurchasedFeature: (state, action: PayloadAction<string>) => {
      if (!state.purchasedFeatures.includes(action.payload)) {
        state.purchasedFeatures.push(action.payload);
      }
    },
    setSubscriptionStatus: (state, action: PayloadAction<IAPState['subscriptionStatus']>) => {
      state.subscriptionStatus = action.payload;
    },
  },
});

export const {
  setPremium,
  addPurchasedFeature,
  setSubscriptionStatus,
} = iapSlice.actions;

export default iapSlice.reducer;
