import { configureStore } from "@reduxjs/toolkit";
import utilisateursReducer from "../features/utilisateurs/utilisateursSlice";

export const store = configureStore({
  reducer: {
    utilisateurs: utilisateursReducer
  }
});