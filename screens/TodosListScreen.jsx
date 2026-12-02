import { View, Text, FlatList, Alert, ActivityIndicator } from "react-native";
import { Button, FAB } from "@rneui/themed";
import Ionicons from "@react-native-vector-icons/ionicons";
import Item from "../components/Item";
import { useSettings } from "../contexts/SettingsProvider";
import { useTodosStore } from "../store/todoStore";

function TodosListScreen({ navigation }) {
  const todos = useTodosStore((state) => state.todos);
  const loadingTodos = useTodosStore((state) => state.loadingTodos);
  const toggleTodo = useTodosStore((state) => state.toggleTodo);
  const removeTodo = useTodosStore((state) => state.removeTodo);
  const clearTodos = useTodosStore((state) => state.clearTodos);
  const { preferences } = useSettings();

  const confirmClearAll = () => {
    Alert.alert("Tout effacer", "Voulez-vous supprimer toutes vos todos ?", [
      { style: "cancel", text: "Annuler" },
      { text: "Tout effacer", onPress: clearTodos },
    ]);
  };

  const confirmDelete = (index) => {
    Alert.alert("Suppression", "Voulez-vous supprimer cette todo ?", [
      { style: "cancel", text: "Annuler" },
      { text: "Supprimer", onPress: () => removeTodo(index) },
    ]);
  };

  if (loadingTodos) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  return (
    <View style={{ flex: 1 }}>
      <Button
        title="Supprimer tout"
        type="clear"
        titleStyle={{ color: "red" }}
        disabled={!todos.length}
        onPress={confirmClearAll}
      />
      <FlatList
        style={{ flex: 1 }}
        data={todos}
        keyExtractor={(todo) => todo.value}
        renderItem={({ item, index }) =>
          !preferences.showTodoDone && item.status === "done" ? null : (
            <Item
              todo={item}
              onToggle={() => toggleTodo(index)}
              onEdit={() => navigation.navigate("EditTodo", { index })}
              onDelete={() => confirmDelete(index)}
            />
          )
        }
        ListEmptyComponent={
          <Text>Vous n'avez pas de todos, créez en une maintenant!</Text>
        }
      />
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