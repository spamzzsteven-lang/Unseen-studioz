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
  const [savedIdeas, setSavedIdeas] = useState([]);

  function handleLogout() {
    setLoggedInEmail("");
    setScreen("home");
    setCurrentIdea(null);
  }

  function handleCreateNewReel() {
    setCurrentIdea(null);
    setScreen("create");
  }

  function handlePreview(idea) {
    setCurrentIdea(idea);
    setScreen("preview");
  }

  function handleSaveIdea(idea) {
    const savedIdea = {
      ...idea,
      id: Date.now().toString(),
    };
    setSavedIdeas((oldIdeas) => [savedIdea, ...oldIdeas]);
    setCurrentIdea(savedIdea);
    setScreen("home");
  }

  function handleOpenIdea(idea) {
    setCurrentIdea(idea);
    setScreen("preview");
  }

  function handleDeleteIdea(ideaToDelete) {
    setSavedIdeas((oldIdeas) =>
      oldIdeas.filter((idea) => idea.id !== ideaToDelete.id)
    );

    if (currentIdea?.id === ideaToDelete.id) {
      setCurrentIdea(null);
    }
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
          initialIdea={currentIdea}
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
          onSaveIdea={handleSaveIdea}
        />
      </>
    );
  }

  return (
    <>
      <StatusBar style="light" />
      <HomeScreen
        email={loggedInEmail}
        savedIdeas={savedIdeas}
        onCreateReel={handleCreateNewReel}
        onOpenIdea={handleOpenIdea}
        onDeleteIdea={handleDeleteIdea}
        onLogout={handleLogout}
      />
    </>
  );
      }
