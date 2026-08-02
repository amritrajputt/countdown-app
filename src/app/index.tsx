import { Text, View, StyleSheet, TextInput, Pressable,Platform } from "react-native";
import { useState } from "react";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function Index() {
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState<number>(0);
  const [showPicker, setShowPicker] = useState(false);

   const onChange = (event: any, selectedDate?: Date) => {
    setShowPicker(Platform.OS === "ios"); // keep open on iOS, close on Android
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  setInterval(() => {

  }, 1000);

  const handleAdd = () => {
    setShowPicker(true);
    LocalStorage.setItem("date", date.toISOString());

  }

 


  return (
    <View style={styles.container}>
      <Text style={styles.text}>CountDown</Text>
      <View style={{ width: 200, height: 200 }} >
        <Text style={{ fontSize: 30, fontWeight: "bold", color: "black", justifyContent: "center", alignItems: "center" }}>
          { }</Text>
         {showPicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={onChange}
        />
      )}
        <Pressable style={styles.button}  onPress={handleAdd}>
          <Text style={{ fontSize: 20, fontWeight: "bold", color: "black",  alignItems: "center" }}>choose date</Text>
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
  button: { width: 200, height: 50, borderWidth: 1, borderColor: "gray", backgroundColor: "#23d731", borderRadius: 5, paddingBottom: 10, gap: 10 }
});
