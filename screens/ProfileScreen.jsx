import { View, Text, StyleSheet, Alert } from "react-native";
import { useSettings } from "../contexts/SettingsProvider";
import { Avatar, Icon, ListItem, Switch } from "@rneui/themed";
import Ionicons from "@react-native-vector-icons/ionicons";
// import storage from "../lib/storage";
import * as ImagePicker from "expo-image-picker";
function ProfileScreen() {
  const { preferences, setPreferences, stockerPreferences } = useSettings();
  const handleChangeShowTodoDone = async (valeur) => {
    const newPreferences = { ...preferences, showTodoDone: valeur };
    stockerPreferences(newPreferences);
  };

  const handleChangeImage = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync(true);
    console.log("permission result", permissionResult);

    if (!permissionResult.granted) {
      Alert.alert(
        "Permission required",
        "Permission to access the media library is required",
      );
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      mediaTypes: ["images"],

      aspect: [4, 4],
      quality: 1,
      allowsMultipleSelection: false,
    });

    console.log("result", result);
    if (!result.canceled) {
      const newPreferences = {
        ...preferences,
        imageFile: result.assets[0].uri,
      };
      stockerPreferences(newPreferences);
    }
  };

  const handleRemoveImage = () => {
    if (!preferences.imageFile) {
      return;
    }
    Alert.alert("Photo de profil", "Voulez vous supprimer votre photo ?", [
      { text: "Annuler", style: "cancel" },
      {
        text: "Supprimer",
        style: "destructive",
        onPress: () => {
          const newPreferences = { ...preferences, imageFile: "" };
          stockerPreferences(newPreferences);
        },
      },
    ]);
  };

  return (
    <View style={styles.main}>
      <Avatar
        rounded
        containerStyle={{ backgroundColor: "gray" }}
        size={150}
        icon={
          !preferences.imageFile
            ? { type: "ionicon", name: "person" }
            : undefined
        }
        onLongPress={handleRemoveImage}
        source={
          preferences.imageFile ? { uri: preferences.imageFile } : undefined
        }
      >
        <Avatar.Accessory
          rounded
          size={50}
          containerStyle={{ borderRadius: 40 }}
          name="camera"
          type="ionicon"
          onPress={handleChangeImage}
        />
        <Avatar.Accessory
          rounded
          size={50}
          containerStyle={{ borderRadius: 40 }}
          name="camera"
          type="ionicon"
          onPress={handleChangeImage}
        />
      </Avatar>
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
