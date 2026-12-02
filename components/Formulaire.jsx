import { StyleSheet, View, Button } from "react-native";
import { useEffect, useState } from "react";
import { Input } from "@rneui/themed";
function Formulaire({
  errorMessage,
  onValueChange,
  onSubmit,
  onCancel,
  initialData = "", // pour la création, pas besoin de l'envoyer, ce sera vide par défaut, pour l'édition ce sera "obligatoire"
}) {
    console.log(initialData);
  const [state, setState] = useState(initialData);
<<<<<<< Updated upstream

//   useEffect(() => {
//     setState(initialData)
//   },[initialData])
=======
  //   useEffect(() => {
  //     setState(initialData)
  //   },[initialData])
>>>>>>> Stashed changes
  const handleChangeText = (valeur) => {
    setState(valeur);
    onValueChange();
  };
  return (
    <View style={styles.main}>
      <Input
        placeholder="Indiquez votre tâche ici..."
        leftIcon={{ type: "ionicon", name: "rocket" }}
        onChangeText={handleChangeText}
        value={state}
        errorMessage={errorMessage}
        // onChangeText={(valeur) => handleChangeText(valeur)}
      />
      <View style={styles.buttons}>
        <Button title="Annuler" type="clear" onPress={onCancel} />
        <Button
          title={initialData ? "Editer la tâche" : "Ajouter la tâche"}
          disabled={!state.length}
          onPress={() => onSubmit(state)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    justifyContent: "flex-start",
    paddingHorizontal: 20,
    marginTop: 50,
  },
  buttons: {
    flexDirection: "row",
    gap: 10,
    justifyContent: "center",
  },
});

export default Formulaire;
