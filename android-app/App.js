import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
} from "react-native";

import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import CreateReelScreen from "./screens/CreateReelScreen";
import PreviewScreen from "./screens/PreviewScreen";

import {
  loadSavedIdeas,
  saveSavedIdeas,
} from "./services/ideaStorage";

export default function App() {
  const [screen, setScreen] = useState("login");
  const [savedIdeas, setSavedIdeas] = useState([]);
  const [selectedIdea, setSelectedIdea] = useState(null);
  const [previewReturnScreen, setPreviewReturnScreen] =
    useState("create");
  const [isLoadingIdeas, setIsLoadingIdeas] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadIdeas() {
      const ideas = await loadSavedIdeas();

      if (isMounted) {
        setSavedIdeas(ideas);
        setIsLoadingIdeas(false);
      }
    }

    loadIdeas();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleLogin = () => {
    setScreen("home");
  };

  const handleLogout = () => {
    setSelectedIdea(null);
    setScreen("login");
  };

  const handleCreateReel = () => {
    setSelectedIdea(null);
    setScreen("create");
  };

  const handlePreviewIdea = (idea) => {
    setSelectedIdea(idea || {});
    setPreviewReturnScreen("create");
    setScreen("preview");
  };

  const handleOpenSavedIdea = (idea) => {
    setSelectedIdea(idea || {});
    setPreviewReturnScreen("home");
    setScreen("preview");
  };

  const handleSaveIdea = async (idea) => {
    const ideaToSave = {
      ...(selectedIdea || {}),
      ...(idea || {}),
      id:
        idea?.id ||
        selectedIdea?.id ||
        `idea-${Date.now()}`,
      createdAt:
        idea?.createdAt ||
        selectedIdea?.createdAt ||
        new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const existingIndex = savedIdeas.findIndex(
      (savedIdea) => savedIdea.id === ideaToSave.id
    );

    let updatedIdeas;

    if (existingIndex >= 0) {
      updatedIdeas = savedIdeas.map((savedIdea, index) =>
        index === existingIndex ? ideaToSave : savedIdea
      );
    } else {
      updatedIdeas = [ideaToSave, ...savedIdeas];
    }

    setSavedIdeas(updatedIdeas);
    setSelectedIdea(ideaToSave);

    await saveSavedIdeas(updatedIdeas);

    setScreen("home");
  };

  const handleDeleteIdea = async (ideaToDelete) => {
    const deleteId =
      typeof ideaToDelete === "string"
        ? ideaToDelete
        : ideaToDelete?.id;

    if (!deleteId) return;

    const updatedIdeas = savedIdeas.filter(
      (savedIdea) => savedIdea.id !== deleteId
    );

    setSavedIdeas(updatedIdeas);
    await saveSavedIdeas(updatedIdeas);
  };

  const handleNavigate = (screenName, params) => {
    const name = String(screenName || "").toLowerCase();
    const idea = params?.idea || params?.draft || params;

    if (name.includes("preview")) {
      handlePreviewIdea(idea);
      return;
    }

    if (name.includes("create")) {
      handleCreateReel();
      return;
    }

    if (name.includes("home")) {
      setScreen("home");
      return;
    }

    if (name.includes("login")) {
      setScreen("login");
    }
  };

  const navigation = {
