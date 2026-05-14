import { createSlice } from "@reduxjs/toolkit";

const token = localStorage.getItem('token') || "";
const initialState = {
  name: "",
  email: "",
  token: token,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload;
    },
    setUser: (state, action) => {
      state.name = action.payload.name;
      state.email = action.payload.email;
    },
  },
});

// Action creators are generated for each case reducer function
export const { setToken, setUser } = userSlice.actions;

export default userSlice.reducer;
