import { View, Text, StyleSheet } from "react-native";
import { Input, Button } from "@rneui/themed";
import { Controller, useForm } from "react-hook-form";
import useLogin from "../requests/useLogin";
function LoginScreen() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { username: "emilys", password: "emilyspass" },
  });

  const { mutate, isPending, isError, error} = useLogin();

  const onSubmit = (formData) => {
    console.log("connexion de", formData);
    mutate(formData)
  };

  return (
    <View style={styles.main}>
      <Text style={styles.title}>Connexion {error?.message}</Text>
      <Controller
        control={control}
        name="username"
        rules={{ required: "Le nom d'utilisateur est requis" }}
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            label="Nom d'utilisateur"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            autoCapitalize="none"
            autoCorrect={false}
            errorMessage={errors.username?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        rules={{
          required: "Le mot de passe est requis",
          minLength: { value: 4, message: "4 caractères minimum" },
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            label="Mot de passe"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            secureTextEntry
            errorMessage={errors.password?.message}
          />
        )}
      />
      <Button title="Se connecter" onPress={handleSubmit(onSubmit)} />
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },
});

export default LoginScreen;