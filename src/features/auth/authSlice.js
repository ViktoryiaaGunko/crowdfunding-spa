import { createSlice } from '@reduxjs/toolkit';

const TOKEN_KEY = 'accessToken';
const USER_KEY = 'user';

function readToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch (error) {
    return null;
  }
}

function readUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
}

function writeToLocalStorage(accessToken, user) {
  try {
    if (accessToken) {
      localStorage.setItem(TOKEN_KEY, accessToken);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }

    if (user) {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(USER_KEY);
    }
  } catch (error) {
    // localStorage может быть недоступен (приватный режим и т.п.)
  }
}

const initialState = {
  user: readUser(),
  accessToken: readToken(),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  // change state
  reducers: {
    setCredentials(state, action) {
      const { user, accessToken } = action.payload;
      state.user = user;
      state.accessToken = accessToken;
      writeToLocalStorage(accessToken, user);
    },
    logout(state) {
      state.user = null;
      state.accessToken = null;
      writeToLocalStorage(null, null);
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;

export const selectCurrentUser = (state) => state.auth.user;
export const selectAccessToken = (state) => state.auth.accessToken;
export const selectIsAuthenticated = (state) => Boolean(state.auth.accessToken);

export default authSlice.reducer;
