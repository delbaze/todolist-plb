import { createContext, useContext, useEffect, useState } from "react";
import storage from "../lib/storage";

const defaultSettings = { showTodoDone: true, imageFile: "" };

const ContextSettings = createContext({
  preferences: defaultSettings,
  setPreferences: () => {},
  stockerPreferences: async (data) => {},
});

export const useSettings = () => {
  const context = useContext(ContextSettings);
  return context;
};
// setPreferences((prefs) => ({ ...preferences, maNouvellePref: ""}))

function SettingsProvider({ children }) {
  const [preferences, setPreferences] = useState(defaultSettings);

  const getPreferences = async () => {
    const saved = await storage.load({ key: "preferences" });
    if (saved) {
      setPreferences({ ...defaultSettings, ...saved });
    }
  };

  const stockerPreferences = async (data) => {
    setPreferences(data);
    await storage.save({ key: "preferences", data });
  };
  useEffect(() => {
    getPreferences();
  }, []);
  return (
    <ContextSettings
      value={{ preferences, setPreferences, stockerPreferences }}
    >
      {children}
    </ContextSettings>
  );
}

export default SettingsProvider;
