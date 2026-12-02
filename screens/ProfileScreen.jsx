import { View, Text, StyleSheet } from "react-native";
import { useSettings } from "../contexts/SettingsProvider";
import { Avatar, Icon, ListItem, Switch } from "@rneui/themed";
import Ionicons from "@react-native-vector-icons/ionicons";
// import storage from "../lib/storage";

function ProfileScreen() {
  const { preferences, setPreferences, stockerPreferences } = useSettings();
  const handleChangeShowTodoDone = async (valeur) => {
    const newPreferences = { ...preferences, showTodoDone: valeur };
    stockerPreferences(newPreferences);
    // setPreferences(newPreferences);
    // await storage.save({key: "preferences", data: newPreferences})
  };
  return (
    <View style={styles.main}>
      <Avatar rounded containerStyle={{backgroundColor: "gray"}} size={150} />
      <View style={{ width: 430, padding: 20 }}>
        <ListItem bottomDivider>
          <Ionicons name="settings" size={24} />
          <ListItem.Content>
            <ListItem.Title>
              <Text>Afficher les todos terminées</Text>
            </ListItem.Title>
          </ListItem.Content>
          <ListItem.Content right>
            <Switch
              value={preferences.showTodoDone}
              onValueChange={handleChangeShowTodoDone}
            />
          </ListItem.Content>
        </ListItem>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
export default ProfileScreen;
