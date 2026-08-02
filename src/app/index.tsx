import { Text, View, StyleSheet, TextInput, Pressable } from "react-native";
import { useState } from "react";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function Index() {
  const [date, setData] = useState(new Date());
  const [time, setTime] = useState<number>(0);
  const [showPicker, setShowPicker] = useState(false);

  setInterval(() => {

  }, 1000);

  const handleAdd = () => {
    setShowPicker(true);
    // setMinutes(date.getMinutes());
    alert(date.toLocaleString());

  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>CountDown</Text>
      <View style={{ width: 200, height: 200 }} >
        <Text style={{ fontSize: 30, fontWeight: "bold", color: "black", justifyContent: "center", alignItems: "center" }}>
          { }</Text>
        <TextInput style={styles.input} placeholder="Enter Date" />
        <Pressable style={styles.button} onPress={handleAdd}>
  <Text >Add</Text>
</Pressable>

    </View>
    </View >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 30,
    fontWeight: "bold",
    color: "black",
  },
  input: {
    width: 200,
    height: 50,
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 5,
    paddingBottom: 10,
    gap: 10,
  },
  button: {width: 200, height: 50, borderWidth: 1, borderColor: "black",backgroundColor:"green", borderRadius: 5, paddingBottom: 10, gap: 10}
});
