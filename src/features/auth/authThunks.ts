
import type {User } from './authTypes';

import { createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';
import { setAccessToken } from '../../services/tokenStore';


import { disconnectUserChatSocket } from "../../services/websocket";

import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider as provider } from "../GoogleLogin/Firebase.ts";


export const loginUser  = createAsyncThunk(
  'auth/login',
    async (
    credentials: { email: string; password: string }
  ) => {
    const response = await api.post(
      "/auth/login",
      credentials
    );

    setAccessToken(response.data.access_token);

    const userResponse = await api.get("/auth/me") as { data: User };

    return userResponse.data;
  }
)

export const registerUser  = createAsyncThunk(
    "auth/register",
    async (
        credentials: { name: string; email: string; password: string }
    ) => {
        const response = await api.post(
            "/auth/register",
            credentials
        );

        // setAccessToken(response.data.access_token);
         return response.data as User;

       
    }
)



export const loadCurrentUser = createAsyncThunk(
    "auth/loadCurrentUser",
    async () => {   
        try {
      const response = await api.post("/auth/refresh");
      setAccessToken(response.data.access_token);

      const userResponse = await api.get<User>("/auth/me");

      return userResponse.data;
    } catch (error) {
      setAccessToken(null);
      throw error;
    }
})



export const logoutUser = createAsyncThunk(
  "auth/logout",
  async () => {
    disconnectUserChatSocket();

    try {
      await api.post("/auth/logout");
    } finally {
      setAccessToken(null);
    }
  }
);





// Adjust the Firebase import path to match your project.

export const loginWithGoogle = createAsyncThunk(
  "auth/loginWithGoogle",
  async (_, { rejectWithValue }) => {
    try {
      // 1. Open Google's sign-in popup.
      const result = await signInWithPopup(auth, provider);

      // 2. Get the Firebase ID token.
      console.log("Google login result:", result);
      const firebaseToken = await result.user.getIdToken();



      // 3. Exchange it with your backend for app authentication.
      const response = await api.post("/auth/google-login", { firebaseToken });
      setAccessToken(response.data.access_token);

      const userResponse = await api.get<User>("/auth/me");
      return userResponse.data;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error
          ? error.message
          : "Unable to sign in with Google."
      );
    }
  }
);
