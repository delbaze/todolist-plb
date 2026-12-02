import { View, Text, Button } from "react-native";
import { useState, useEffect } from "react"; // hook => use...

function Demo1() {
  const [maValeur, setMaValeur] = useState(0);

  const handlePress = () => {
    setMaValeur((maValeurInstantT) => { return maValeurInstantT + 1});
    console.log(maValeur);
  }

  useEffect(() => {
    console.log("maValeur reelle", maValeur)
  },[maValeur])
  return (
    <View>
      <Button
        title="Press demo"
        onPress={handlePress}
      />
      <Text>{maValeur}</Text>
    </View>
  );
}

export default Demo1;
