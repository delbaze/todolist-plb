import { View, Text, ActivityIndicator } from "react-native";
import { useEffect, useState } from "react";
import Formulaire from "../components/Formulaire";
import storage from "../lib/storage";

function EditTodoScreen({ navigation, route }) {
  const { index } = route.params;
  const [error, setError] = useState("");
  const [todo, setTodo] = useState(null);
  // const {setLoading} = useLoader();

  useEffect(() => {
    const loadTodo = async () => {
      const list = await storage.load({ key: "todoslist", defaultValue: [] });
      // setTimeout(() => {
      setTodo(list[index]);
      // },3000);
    };
    loadTodo();
  }, [index]);

  const handleEditTodo = async (state) => {
    const oldList = (await storage.load({ key: "todoslist" })) || [];
    const newValue = state.trim().toLowerCase();

    const alreadyExists = oldList.some(
      (todo) => todo.value.trim().toLowerCase() === newValue,
    );
    if (alreadyExists) {
      setError("Cette tâche existe déjà");
      return;
    }

    const newList = oldList.map((t, i) =>
      i === index ? { ...t, value: state } : t,
    );
    await storage.save({
      key: "todoslist",
      data: newList,
    });
    navigation.goBack();
  };

  if (!todo) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }
  return (
    <Formulaire
      errorMessage={error}
      onValueChange={() => setError("")}
      onSubmit={handleEditTodo}
      onCancel={() => navigation.goBack()}
      initialData={todo.value}
    />
  );
}

export default EditTodoScreen;
