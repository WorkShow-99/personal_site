import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import { useDispatch, useSelector } from "react-redux";
import type { TypedUseSelectorHook } from "react-redux";
import adminReducer, { sessionExpired } from "../features/auth/adminSlice";
import { registerSessionExpiredHandler } from "../services/adminApi";

import chatReducer from "../features/chat/chatSlice";


export const store = configureStore({
  reducer: {
    auth: authReducer,
    admin: adminReducer,
    chat: chatReducer,
  },
});

registerSessionExpiredHandler(() => store.dispatch(sessionExpired()));

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// src/store/index.ts



// If a token refresh fails while the admin is using the panel,
// move the app to "unauthenticated" so the guard redirects to login.
