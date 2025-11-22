import { configureStore } from "@reduxjs/toolkit";

// Dummy reducer to prevent Redux warnings
const dummyReducer = (state = {}) => state;

export const store = configureStore({
  reducer: {
    dummy: dummyReducer,
    // Add slices here as needed
  },
});

export default store;
