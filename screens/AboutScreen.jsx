import { View, Text, StyleSheet } from "react-native";
import Demo from "../modules/demo";


function AboutScreen() {
  return (
    <View style={styles.main}>
      <Text>Appareil : {Demo.getModel()}</Text>
      <Text style={styles.title}>Todolist</Text>
      <Text>Version 1.0.0</Text>
      <Text style={styles.description}>
        Une liste de tâches réalisée pendant la formation React Native.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  description: {
    marginTop: 20,
    textAlign: "center",
  },
});

export default AboutScreen;