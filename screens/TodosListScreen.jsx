import { View, Text } from "react-native";
import { FAB } from "@rneui/themed";
import Ionicons from "@react-native-vector-icons/ionicons";
// import { useNavigation } from "@react-navigation/native";

function TodosListScreen({ navigation }) {
  // const navigation = useNavigation();
  return (
    <View style={{ flex: 1 }}>
      <Text>Ici il y aura la liste</Text>
      <FAB
        color="blue"
        placement="right"
        icon={() => <Ionicons name="add" color="white" size={24} />}
        onPress={() => navigation.navigate("CreateTodo")}
      />
    </View>
  );
}

export default TodosListScreen;
