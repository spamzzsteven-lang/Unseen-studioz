import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import CreateReelScreen from "./screens/CreateReelScreen";
import PreviewScreen from "./screens/PreviewScreen";

export default function App() {
  const [loggedInEmail, setLoggedInEmail] = useState("");
  const [screen, setScreen] = useState("home");
  const [currentIdea, setCurrentIdea] = useState(null);

  function handleLogout() {
    setLoggedInEmail("");
    setScreen("home");
    setCurrentIdea(null);
  }

  function handlePreview(idea) {
    setCurrentIdea(idea);
    setScreen("preview");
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
        <CreateReelScreen
          onBack={() => setScreen("home")}
          onPreview={handlePreview}
        />
      </>
    );
  }

  if (screen === "preview") {
    return (
      <>
        <StatusBar style="light" />
        <PreviewScreen
          idea={currentIdea}
          onBack={() => setScreen("create")}
        />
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
