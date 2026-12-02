import { ActivityIndicator } from "react-native";
function Loading({ loading, children }) {
  return (
    <>
      {loading ? (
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
      ) : (
        <>
          {children}
        </>
      )}
    </>
  );
}

export default Loading;
