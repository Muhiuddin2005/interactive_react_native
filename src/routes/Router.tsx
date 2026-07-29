import React, { useContext, useEffect, useState } from 'react';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { AuthContext } from '../services/AuthContext';
import AppStack from './AppStack';
import AuthStack from './AuthStack';

export default function Router(): React.JSX.Element {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const { authService, isLoggedIn, setIsLoggedIn } = useContext(AuthContext);

  useEffect(() => {
    authService
      .getCurrentUser()
      .then((user) => {
        setIsLoggedIn(!!user);
      })
      .finally(() => setIsLoading(false));
  }, [authService, setIsLoggedIn]);

  // Guard Clause: Loading spinner while validating auth state
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF2C55" />
      </View>
    );
  }

  // Conditional Stack Swap
  return (
    <NavigationContainer>
      {isLoggedIn ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
  },
});
