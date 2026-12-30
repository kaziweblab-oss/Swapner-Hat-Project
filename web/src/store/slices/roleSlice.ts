import { createSlice } from "@reduxjs/toolkit";
import { ROLE, type Role } from "../../constant";

interface roleState {
  role: Role;
}

const roleSlice = createSlice({
  name: "user",
  initialState: {
    role: ROLE.GUEST,
  } satisfies roleState as roleState,
  reducers: {
    setRole: (state, action) => {
      state.role = action.payload;
    },
  },
});

export const { setRole } = roleSlice.actions;

export default roleSlice.reducer;
