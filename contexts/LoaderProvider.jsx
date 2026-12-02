import { createContext, useContext, useState } from "react";
import { ActivityIndicator } from "react-native";

const ContextLoader = createContext({
  loading: true,
  setLoading: () => {},
});

export const useLoader = () => {
  const context = useContext(ContextLoader);
  return context;
};

function LoaderProvider({ children }) {
  const [loading, setLoading] = useState(false);

  return (
    <ContextLoader value={{ loading, setLoading }}>
      {loading && (
        <ActivityIndicator
          size="large"
          color="white"
          style={{
            zIndex: 300,
            backgroundColor: "rgba(52, 52, 52, 0.4)",
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            bottom: 0,
            alignItems: "center",
            justifyContent: "center",
          }}
        />
      )}
      {children}
    </ContextLoader>
  );
}

export default LoaderProvider;
