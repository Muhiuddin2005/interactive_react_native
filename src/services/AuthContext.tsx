import React, { createContext, useState } from 'react';
import type { PropsWithChildren } from 'react';
import authService from './AuthService';

type AuthContextType = {
  isLoggedIn: boolean;
  setIsLoggedIn: (status: boolean) => void;
  authService: typeof authService;
};

export const AuthContext = createContext<AuthContextType>({
  isLoggedIn: false,
  setIsLoggedIn: () => {},
  authService,
});

export const AuthProvider = ({ children }: PropsWithChildren<{}>): React.JSX.Element => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  return (
    <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn, authService }}>
      {children}
    </AuthContext.Provider>
  );
};
