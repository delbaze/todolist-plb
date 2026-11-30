import { Text, View } from "react-native";
import { createStackNavigator } from "@react-navigation/stack";
import TodosListScreen from "../screens/TodosListScreen";
import CreateTodoScreen from "../screens/CreateTodoScreen";

const Stack = createStackNavigator();

function TodosNavigator(props) {
    console.log("props", props);
  return (
    <Stack.Navigator
      initialRouteName="TodosList"
      screenOptions={{ headerShown: true }}
    >
      <Stack.Screen name="TodosList" component={TodosListScreen} />
      <Stack.Screen name="CreateTodo" component={CreateTodoScreen} />
    </Stack.Navigator>
  );
}

export default TodosNavigator;
