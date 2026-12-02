import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import * as SecureStore from "expo-secure-store";
import { immer } from "zustand/middleware/immer";
const secureStorage = {
  getItem: (name) => SecureStore.getItemAsync(name),
  setItem: (name, value) => SecureStore.setItemAsync(name, value),
  removeItem: (name) => SecureStore.deleteItemAsync(name),
};


export const useAuthStore = create(
    persist(
        immer(
            (set, get) => ({
                user: null,
                token: null,
                hasHydrated: false,
                setSession: (user, token) => set({user, token}),
                logout: () => set({user: null, token: null}),
                setHasHydrated: (value) => set({hasHydrated: value})
            })
        ),
        {
            name: "auth-session",
            storage: createJSONStorage(() => secureStorage),
            partialize: (state) => ({user: state.user, token: state.token}),
            onRehydrateStorage: () => (state) => {
                state?.setHasHydrated(true);
            }
        }
    )
)
