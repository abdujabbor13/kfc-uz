import { configureStore } from "@reduxjs/toolkit";
import { appFetch } from "./ApiFetch/AppFetch";

export const store = configureStore({
  reducer: {
    [appFetch.reducerPath]:appFetch.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(appFetch.middleware)
})