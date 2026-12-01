import AsyncStorage from "@react-native-async-storage/async-storage";

const storage = {
  save: async ({ key, data }) => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(data)); // key = todoslist, data: [{valeur: "matodo1", status: "undone"}, "matodo2"]
    } catch (err) {
      console.error("err", err);
    }
  },
  load: async ({ key, defaultValue = null }) => {
    try {
      const data = await AsyncStorage.getItem(key);
      return data ? JSON.parse(data) : defaultValue;
    } catch (err) {
      console.err("err", err);
      return defaultValue;
    }
  },
  remove: async ({ key }) => {
    try {
      await AsyncStorage.removeItem(key);
    } catch (err) {
      console.err("err", err);
    }
  },
};

export default storage;
