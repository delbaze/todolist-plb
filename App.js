import { StatusBar } from 'expo-status-bar';
import {  StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import MainNavigator from './navigators/MainNavigator';
import LoaderProvider from './contexts/LoaderProvider';
import SettingsProvider from './contexts/SettingsProvider';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import LoginScreen from './screens/LoginScreen';
import { useState } from 'react';
import { useAuthStore } from './store/authStore';

const queryClient = new QueryClient({});

export default function App() {

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const token = useAuthStore((state) => state.token);
  console.log('%c⧭', 'color: #aa00ff', token);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={["bottom", "top"]}>
        <QueryClientProvider client={queryClient}>
          <SettingsProvider>
            <LoaderProvider>
              {token ? (
                <MainNavigator />
              ) : (
                <LoginScreen />
              )}
              {/* <MainNavigator /> */}
            </LoaderProvider>
          </SettingsProvider>
        </QueryClientProvider>
        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 120,
    backgroundColor: "blue",
    justifyContent: "center",
    alignItems: "center"
  },
  title: {
    color: "white",
    fontSize: 24, 
    fontWeight: "bold"
  },
  content: {
    flex:1,
    justifyContent: "center"
  },
   row: {
    flexDirection: "row",
    justifyContent: "space-evenly",
  },
  squareRed: {
    width: 60,
    height: 60,
    backgroundColor: "tomato",
  },
  squareYellow: {
    width: 60,
    height: 60,
    backgroundColor: "gold",
  },
  squareGreen: {
    width: 60,
    height: 60,
    backgroundColor: "seagreen",
  },
  footer: {
    color: "gray",
    textAlign: "center",
    padding: 20
  }
});
