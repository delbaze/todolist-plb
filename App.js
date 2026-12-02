import { StatusBar } from 'expo-status-bar';
import {  StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import MainNavigator from './navigators/MainNavigator';
import LoaderProvider from './contexts/LoaderProvider';
import SettingsProvider from './contexts/SettingsProvider';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={["bottom", "top"]}>
        <SettingsProvider>
          <LoaderProvider>
            <MainNavigator />
          </LoaderProvider>
        </SettingsProvider>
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
