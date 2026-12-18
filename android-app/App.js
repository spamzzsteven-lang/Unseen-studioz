import React, { useState } from "react";
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
} from "react-native";

import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import CreateReelScreen from "./screens/CreateReelScreen";
import PreviewScreen from "./screens/PreviewScreen";

function isIdeaObject(value) {
  if (!value || typeof value !== "object") {
    return false;
  }

  if (value.nativeEvent) {
    return false;
  }

  return Boolean(
    value.id ||
      value.title ||
      value.combo ||
      value.mood ||
      value.attire ||
      value.song ||
      value.songName ||
      value.caption ||
      value.createdAt
  );
}

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [currentScreen, setCurrentScreen] = useState("login");
  const [selectedIdea, setSelectedIdea] = useState(null);

  const openHome = () => {
    setIsUnlocked(true);
    setCurrentScreen("home");
  };

  const openCreate = (idea) => {
    if (isIdeaObject(idea)) {
      setSelectedIdea(idea);
    }

    setCurrentScreen("create");
  };

  const openPreview = (idea) => {
    if (isIdeaObject(idea)) {
      setSelectedIdea(idea);
    }

    setCurrentScreen("preview");
  };

  const goBack = () => {
    if (currentScreen === "preview") {
      setCurrentScreen("create");
      return;
    }

    if (currentScreen === "create") {
      setCurrentScreen("home");
    }
  };

  const navigate = (screen, params = {}) => {
    const name = String(screen || "").toLowerCase();

    const idea =
      params.idea ||
      params.draft ||
      params.reelIdea ||
      params.selectedIdea ||
      null;

    if (isIdeaObject(idea)) {
      setSelectedIdea(idea);
    }

    if (name.includes("preview")) {
      setCurrentScreen("preview");
      return;
    }

    if (name.includes("create")) {
      setCurrentScreen("create");
      return;
    }

    if (name.includes("home")) {
      setCurrentScreen("home");
      return;
    }

    if (name.includes("login")) {
      setCurrentScreen("login");
    }
  };

  const navigation = {
    navigate,
    goBack,
    openHome,
    openCreate,
    openPreview,
  };

  const commonProps = {
    navigation,
    idea: selectedIdea,
    draft: selectedIdea,
    reelIdea: selectedIdea,
    selectedIdea,
    initialIdea: selectedIdea,
    onBack: goBack,
    goBack,
    onHome: openHome,
    goHome: openHome,
    onCreate: openCreate,
    onCreateReel: openCreate,
    goCreate: openCreate,
    onNewReel: openCreate,
    onOpenCreate: openCreate,
    onPreview: openPreview,
    onOpenPreview: openPreview,
    onGenerate: openPreview,
    onCreatePreview: openPreview,
    onOpenIdea: openPreview,
    onSelectIdea: openPreview,
    onEdit: () => openCreate(selectedIdea),
  };

  let screen = null;

  if (!isUnlocked || currentScreen === "login") {
    screen = (
      <LoginScreen
        {...commonProps}
        onLogin={openHome}
        onContinue={openHome}
        onSignIn={openHome}
      />
    );
  } else if (currentScreen === "create") {
    screen = <CreateReelScreen {...commonProps} />;
  } else if (currentScreen === "preview") {
    screen = <PreviewScreen {...commonProps} />;
  } else {
    screen = <HomeScreen {...commonProps} />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFF7EA"
      />
      <View style={styles.container}>{screen}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFF7EA",
  },
  container: {
    flex: 1,
    backgroundColor: "#FFF7EA",
  },
});
