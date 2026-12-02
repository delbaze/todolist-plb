import { View, Text, ScrollView, FlatList, Alert } from "react-native";
import { Button, FAB, ListItem } from "@rneui/themed";
import { useCallback, useEffect, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import Ionicons from "@react-native-vector-icons/ionicons";
// import { useNavigation } from "@react-navigation/native";
import storage from "../lib/storage";
import Item from "../components/Item";
import { useLoader } from "../contexts/LoaderProvider";
import { useSettings } from "../contexts/SettingsProvider";
import { useTodosStore } from "../store/todoStore";
import Loading from "../components/Loading";

function TodosListScreen({ navigation }) {
  // const navigation = useNavigation();
  const [todos, setTodos] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const { setLoading } = useLoader();
  const { preferences } = useSettings();

  const clearAll = async () => {
    await storage.remove({ key: "todoslist" });
    setTodos([]);
  };
  const confirmClearAll = () => {
    Alert.alert(
      "Tout effacer",
      "Vous voulez-vous supprimer toutes vos todos ? ",
      [
        { style: "cancel", text: "Annuler" },
        { text: "Tout effacer", onPress: clearAll },
      ],
    );
  };

  const toggleTodo = async (index) => {
    console.log(`Je veux changer le checked de l'index ${index}`);
    const newTodos = todos.map((todo, i) =>
      i === index
        ? { ...todo, status: todo.status === "done" ? "undone" : "done" }
        : // ? { value: todo.value, status: todo.status, status: todo.status === "done" ? "undone" : "done" }
          todo,
    );

    newTodos.sort((a, b) => {
      if (a.status === "undone" && b.status === "done") return -1;
      if (a.status === "done" && b.status === "undone") return 1;
      return 0;
    });
    setTodos(newTodos);
    await storage.save({ key: "todoslist", data: newTodos });
  };

  // if (loadingTodos) {
  //   return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  // }

  const handleRefresh = async () => {
    setRefreshing(true);
    await getTodos();
    setRefreshing(false);
  };
  useFocusEffect(
    useCallback(() => {
      getTodos();
    }, []),
  );

  // const getTodos = async () => {
  //   const data = await storage.load({ key: "todoslist", defaultValue: [] });
  //   console.log(data);
  //   setTodos(data);
  // };
  // useEffect(() => {
  //   const unsubscribe = navigation.addListener("focus", () => {
  //     getTodos();
  //   })

  //   return unsubscribe;
  // }, []);
  return (
    <Loading loading={loadingTodos}>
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
    </Loading>
  );
}

export default TodosListScreen;
