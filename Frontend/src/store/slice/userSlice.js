import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    authUser: null,
    selectedUser:null,
    otherUser: [],
    onlineUser:[],
    isAuthenticated:false
  }
const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setAuthUser: (state, action) => {
      state.authUser = action.payload
    },
    setSelectedUser: (state, action) => {
      state.selectedUser = action.payload
    },
    setOtherUser: (state, action) => {
      state.otherUser = action.payload
    },
    setOnlineUser: (state, action) => {
      state.onlineUser = action.payload
    },
     setIsAuthenticated: (state, action) => {
    state.isAuthenticated = action.payload;
  },
    resetUser:()=>initialState,
  }
})

export const { setAuthUser, setSelectedUser, setOtherUser, setOnlineUser, setIsAuthenticated, resetUser } = userSlice.actions;
export default userSlice.reducer;

