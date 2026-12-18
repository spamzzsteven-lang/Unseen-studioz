import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import CreateReelScreen from "./screens/CreateReelScreen";

export default function App() {
  const [loggedInEmail, setLoggedInEmail] = useState("");
  const [screen, setScreen] = useState("home");

  function handleLogout() {
    setLoggedInEmail("");
    setScreen("home");
  }

  if (!loggedInEmail) {
    return (
      <>
        <StatusBar style="light" />
        <LoginScreen onLogin={setLoggedInEmail} />
      </>
    );
  }

  if (screen === "create") {
    return (
      <>
        <StatusBar style="light" />
        <CreateReelScreen onBack={() => setScreen("home")} />
      </>
    );
  }

  return (
    <>
      <StatusBar style="light" />
      <HomeScreen
        email={loggedInEmail}
        onCreateReel={() => setScreen("create")}
        onLogout={handleLogout}
      />
    </>
  );
}
