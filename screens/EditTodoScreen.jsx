import { useEffect } from "react";
import { ActivityIndicator, Text } from "react-native";
import Formulaire from "../components/Formulaire";
import { useTodosStore } from "../store/todoStore";

function EditTodoScreen({ navigation, route }) {
  const { index } = route.params;

  const getTodo = useTodosStore((state) => state.getTodo);
  const editTodo = useTodosStore((state) => state.editTodo);
  const error = useTodosStore((state) => state.error);
  const clearError = useTodosStore((state) => state.clearError);
  const loadingTodos = useTodosStore((state) => state.loadingTodos);

  useEffect(() => {
    clearError();
  }, []);

  const handleEditTodo = (value) => {
    if (editTodo(index, value)) {
      navigation.goBack();
    }
  };

  if (loadingTodos) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  const todo = getTodo(index);
  if (!todo) {
    return <Text>Cette tâche n'existe plus.</Text>;
  }

  return (
    <Formulaire
      submitLabel="Éditer la tâche"
      initialValue={todo.value}
      errorMessage={error}
      onValueChange={clearError}
      onSubmit={handleEditTodo}
      onCancel={() => navigation.goBack()}
    />
  );
}

export default EditTodoScreen;
