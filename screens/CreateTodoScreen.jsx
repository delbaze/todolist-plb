import { useEffect } from "react";
import Formulaire from "../components/Formulaire";
import { useTodosStore } from "../store/todoStore";

function CreateTodoScreen({ navigation }) {
  const addTodo = useTodosStore((state) => state.addTodo);
  const error = useTodosStore((state) => state.error);
  const clearError = useTodosStore((state) => state.clearError);

  useEffect(() => {
    clearError();
  }, []);

  const handleAddTodo = (value) => {
    if (addTodo(value)) {
      navigation.goBack();
    }
  };

  return (
    <Formulaire
      submitLabel="Ajouter la tâche"
      errorMessage={error}
      onValueChange={clearError}
      onSubmit={handleAddTodo}
      onCancel={() => navigation.goBack()}
    />
  );
}

export default CreateTodoScreen;