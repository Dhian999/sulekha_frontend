import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "./store/index.js";

const store = configureStore({
  reducer: {
    users: usersReducer
  }
});

export default store;
