import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { NavigationContainer } from "@react-navigation/native";
import ProfileScreen from "../screens/ProfileScreen";
import AboutScreen from "../screens/AboutScreen";
import TodosNavigator from "./TodosNavigator";
import Ionicons from "@react-native-vector-icons/ionicons";
import UsersListScreen from "../screens/UsersListScreen";
const Tab = createMaterialTopTabNavigator();

function MainNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName="Todos"
        tabBarPosition="bottom"
        screenOptions={{
          tabBarActiveTintColor: "blue",
          tabBarInactiveTintColor: "black",
        }}
      >
        <Tab.Screen
          name="Todos"
          component={TodosNavigator}
          options={{
            tabBarLabel: "Mes Todos",
            tabBarIcon: ({ color }) => (
              <Ionicons color={color} name="list-sharp" size={24} />
            ),
          }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            lazy: true,
            tabBarLabel: "Mon profil",
            tabBarIcon: ({ color }) => (
              <Ionicons color={color} name="person" size={24} />
            ),
          }}
        />
        <Tab.Screen
          name="Users"
          component={UsersListScreen}
          options={{
            lazy: true,
            tabBarLabel: "Utilisateurs",
            tabBarIcon: ({ color }) => (
              <Ionicons color={color} name="person-circle" size={24} />
            ),
          }}
        />
        <Tab.Screen
          name="About"
          component={AboutScreen}
          options={{
            tabBarLabel: "À propos",
            lazy: true,
            tabBarIcon: ({ color }) => (
              <Ionicons color={color} name="information-circle" size={24} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default MainNavigator;
