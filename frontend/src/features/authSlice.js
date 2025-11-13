import { createSlice } from "@reduxjs/toolkit";

const token = localStorage.getItem("accessToken");

const authSlice = createSlice({
  name: "auth",
  initialState: { token: token || null },
  reducers: {
    setToken(state, action) {
      state.token = action.payload;
      localStorage.setItem("accessToken", action.payload);
    },
    clearToken(state) {
      state.token = null;
      localStorage.removeItem("accessToken");
    },
  },
});

export const { setToken, clearToken } = authSlice.actions;
export default authSlice.reducer;
