import { View, Text, ActivityIndicator } from "react-native";
import { useEffect, useState } from "react";
import Formulaire from "../components/Formulaire";
import storage from "../lib/storage";

function EditTodoScreen({ navigation, route }) {
  const { index } = route.params;

  const getTodo = useTodosStore((state) => state.getTodo);
  const editTodo = useTodosStore((state) => state.editTodo);
  const error = useTodosStore((state) => state.error);
  const clearError = useTodosStore((state) => state.clearError);
  const loadingTodos = useTodosStore((state) => state.loadingTodos);
  // const setLoading = useTodosStore((state) => state.setLoading);

  useEffect(() => {
    // setLoading(true);
    clearError();
  }, []);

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

  const todo = getTodo(index);
  if (loadingTodos) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }
  if (!todo) {
    return <Text>Cette tâche n'existe plus.</Text>;
  }

  return (
    <Formulaire
      submitLabel="Éditer la tâche"
      initialData={todo.value}
      errorMessage={error}
      onValueChange={() => setError("")}
      onSubmit={handleEditTodo}
      onCancel={() => navigation.goBack()}
    />
  );
}

export default EditTodoScreen;
