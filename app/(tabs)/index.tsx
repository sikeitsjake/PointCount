import React, { useState } from "react";
import { StyleSheet, Text, View, Button, Alert } from "react-native";
import * as Clipboard from "expo-clipboard";
import { useColorScheme } from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);

  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count > 0 ? count - 1 : 0);
  const reset = () => setCount(0);

  const colorScheme = useColorScheme();

  const copyToClipboard = async () => {
    const message = `+${count}`;
    await Clipboard.setStringAsync(message);
    Alert.alert("Copied!", "Message copied to clipboard. Just paste it into Discord.");
    reset();
  };

  const styles = colorScheme === "dark" ? darkStyles : lightStyles;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Participation Tracker</Text>
      <Text style={styles.counter}>{count}</Text>
      <Button title="+1" onPress={increase} />
      <Button title="-1" onPress={decrease} />
      <Button title="Reset" onPress={reset} />
      <Button title="Copy for Discord" onPress={copyToClipboard} />
    </View>
  );
}

// Light mode styles
const lightStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 20,
  },
  counter: {
    fontSize: 40,
    color: "#000",
    marginBottom: 20,
  },
});

// Dark mode styles
const darkStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
  },
  counter: {
    fontSize: 40,
    color: "#fff",
    marginBottom: 20,
  },
});