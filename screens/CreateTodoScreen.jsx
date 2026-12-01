import { View, Text, StyleSheet } from "react-native";
import { Input, Button } from "@rneui/themed";
import { useState } from "react";
import storage from "../lib/storage";
import Formulaire from "../components/Formulaire";

function CreateTodoScreen({ navigation }) {
  const [error, setError] = useState("");

  const handleAddTodo = async (state) => {
    const oldList = (await storage.load({ key: "todoslist" })) || [];
    const newValue = state.trim().toLowerCase();

    const alreadyExists = oldList.some(
      (todo) => todo.value.trim().toLowerCase() === newValue,
    );
    if (alreadyExists) {
      setError("Cette tâche existe déjà");
      return;
    }
    await storage.save({
      key: "todoslist",
      data: [...oldList, { status: "undone", value: state }],
    });
    navigation.goBack();
  };
  return (
    <Formulaire
      errorMessage={error}
      onValueChange={() => setError("")}
      onSubmit={handleAddTodo}
      onCancel={() => navigation.goBack()}
      // initialData=""
    />
  );
}

export default CreateTodoScreen;
