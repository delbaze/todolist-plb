import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

const normalize = (text) => text.trim().toLowerCase();

export const useTodosStore = create(
  persist(
    immer((set, get) => ({
      todos: [],
      loadingTodos: true,
      error: "",
      addTodo: (value) => {
        let added = false;
        set((state) => {
          // const oldList = state.todos.map((t) => ({ ...t }));
          const newValue = value.trim().toLowerCase();
          const alreadyExists = state.todos.some(
            (todo) => todo.value.trim().toLowerCase() === newValue
          );
          if (alreadyExists) {
            state.error = "Cette tâche existe déjà";
            return;
          }
          state.error = "";
          state.todos.push({ value, status: "undone" });
          added = true;
        });
        return added;
      },
      editTodo: (index, value) => {
        let edited = false;
        set((state) => {
          const alreadyExists = state.todos.some(
            (todo, i) =>
              i !== index && normalize(todo.value) === normalize(value)
          );
          if (alreadyExists) {
            state.error = "Cette tâche existe déjà";
            return;
          }
          state.error = "";
          state.todos[index].value = value;
          edited = true;
        });
        return edited;
      },
      getTodo: (index) => get().todos[index],
      removeTodo: (index) =>
        set((state) => {
          state.todos.splice(index, 1);
        }),

      clearTodos: () =>
        set((state) => {
          state.todos = [];
        }),
      clearError: () =>
        set((state) => {
          state.error = "";
        }),
      toggleTodo: (index) =>
        set((state) => {
          const todo = state.todos[index];
          todo.status = todo.status === "done" ? "undone" : "done";
          state.todos.sort((a, b) => {
            if (a.status === "undone" && b.status === "done") return -1;
            if (a.status === "done" && b.status === "undone") return 1;
            return 0;
          });
        }),
      setLoading: (value) =>
        set((state) => {
          state.loadingTodos = value;
        }),
      //   setLoading: (value) => set({ loadingTodos: value }),
    })),
    {
      name: "todos-storage",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ todos: state.todos }),
      onRehydrateStorage: () => (state) => {
        state?.setLoading(false);
      },
    }
  )
);
