import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";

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
    <>
      <StatusBar style="light" />
      <HomeScreen
        email={loggedInEmail}
        onLogout={() => setLoggedInEmail("")}
      />
    </>
  );
}
