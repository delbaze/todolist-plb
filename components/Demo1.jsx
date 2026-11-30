import { View, Text, Button } from "react-native";
import { useState, useEffect } from "react"; // hook => use...

function Demo1({ texte, texte2, prefix, children }) {
  const [maValeur, setMaValeur] = useState(200);
  // let maValeur = 1;
  // function Demo1(props){
  //     const {texte, texte2} = props;

  const handlePress = () => {
    console.log(`${prefix} j'ai pressé le bouton`);
    // maValeur += 1; // interdit => un état est immuable
    setMaValeur(maValeur + 1);
  };

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    // controller.abort()

    fetch("https://jsonplaceholder.typicode.com/posts", { signal })
      .then((response) => response.json())
      .then((data) => {
        console.log("Data reçues", data);
      })
      .catch((error) => {
        console.log("il y a eu une erreur");
      });

    return () => {
      console.log("J'annule la requête si elle est en encore en cours");
      controller.abort();
    };
  }, []);
  useEffect(() => {
    console.log("je suis dans le useEffect au chargement 1 fois");

    return () => {
      console.log("Je vais être dechargé!");
    };
  }, []);
  useEffect(() => {
    console.log("je suis dans le useEffect Parce que ma valeur change");
  }, [maValeur]);
  return (
    <View>
      <Text>{texte}</Text>
      <Text>{texte2}</Text>
      <Button
        title="Press demo"
        onPress={handlePress}
        // onPress={() => {
        //   console.log("j'ai pressé le bouton");
        // }}
      />
      <Text>{maValeur}</Text>
      {children}
    </View>
  );
}

export default Demo1;
