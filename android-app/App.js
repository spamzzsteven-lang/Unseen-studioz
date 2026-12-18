import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import LoginScreen from "./screens/LoginScreen";

export default function App() {
  const [loggedInEmail, setLoggedInEmail] = useState("");

  if (!loggedInEmail) {
    return (
      <>
        <StatusBar style="light" />
        <LoginScreen onLogin={setLoggedInEmail} />
      </>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.card}>
        <Text style={styles.badge}>PRIVATE STUDIO</Text>
        <Text style={styles.title}>You Are In</Text>
        <Text style={styles.subtitle}>
          Home screen is the next piece.
        </Text>
        <Text style={styles.email}>{loggedInEmail}</Text>

        <Pressable
          style={styles.button}
          onPress={() => setLoggedInEmail("")}
        >
          <Text style={styles.buttonText}>Logout</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0B10",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  card: {
    width: "100%",
    backgroundColor: "#15151F",
    borderColor: "#262635",
    borderWidth: 1,
    borderRadius: 24,
    padding: 28,
  },
  badge: {
    alignSelf: "flex-start",
    color: "#0B0B10",
    backgroundColor: "#E8B86D",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 2,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    overflow: "hidden",
  },
  title: {
    color: "#FFFFFF",
    fontSize: 36,
    fontWeight: "800",
    marginTop: 20,
  },
  subtitle: {
    color: "#B8B8C7",
    fontSize: 16,
    lineHeight: 23,
    marginTop: 10,
  },
  email: {
    color: "#E8B86D",
    fontSize: 15,
    fontWeight: "700",
    marginTop: 18,
  },
  button: {
    backgroundColor: "#E8B86D",
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 28,
  },
  buttonText: {
    color: "#0B0B10",
    fontSize: 17,
    fontWeight: "800",
  },
});
