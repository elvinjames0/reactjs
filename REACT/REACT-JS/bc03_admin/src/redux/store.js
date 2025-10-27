import { configureStore } from "@reduxjs/toolkit";
import demoSlice from "./slices/demoSlice";
import userSlice from "./slices/userSlice";
import reCode from "../pages/recode/recodetoolkit";
export const store = configureStore({
  reducer: {
    demoSlice,
    userSlice,
    reCode,
  },
  //   devTools: false,
});
