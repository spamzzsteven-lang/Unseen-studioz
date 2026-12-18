import React, { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as DocumentPicker from "expo-document-picker";

import * as ideaStorage from "../services/ideaStorage";

const STORAGE_KEY = "unseen_studioz_saved_ideas";

const COMBOS = [
  {
    label: "Couple Only",
    emoji: "💑",
    characters: ["girl", "guy"],
    pets: [],
  },
  {
    label: "Couple + Black Cat",
    emoji: "💑🐱",
    characters: ["girl", "guy"],
    pets: ["black-cat"],
  },
  {
    label: "Couple + Golden Dog",
    emoji: "💑🐶",
    characters: ["girl", "guy"],
    pets: ["golden-dog"],
  },
  {
    label: "Couple + Husky",
    emoji: "💑🐺",
    characters: ["girl", "guy"],
    pets: ["husky"],
  },
  {
    label: "Couple + Two Cats",
    emoji: "💑🐱🐱",
    characters: ["girl", "guy"],
    pets: ["black-cat", "second-cat"],
  },
  {
    label: "Couple + Two Dogs",
    emoji: "💑🐶🐺",
    characters: ["girl", "guy"],
    pets: ["golden-dog", "husky"],
  },
  {
    label: "Girl + Black Cat",
    emoji: "👩🐱",
    characters: ["girl"],
    pets: ["black-cat"],
  },
  {
    label: "Guy + Golden Dog",
    emoji: "👨🐶",
    characters: ["guy"],
    pets: ["golden-dog"],
  },
  {
    label: "Pets Only",
    emoji: "🐶🐱",
    characters: [],
    pets: ["golden-dog", "black-cat"],
  },
];

const MOODS = [
  "Romantic",
  "Happy",
  "Sad",
  "Dreamy",
  "Playful",
  "Emotional",
];

const ATTIRES = [
  "Casual",
  "Festive",
  "Traditional",
  "Winter",
  "Beach",
  "Party",
];

const DURATIONS = [45, 60];

function getInitialText(value, fallback) {
  if (typeof value === "string" && value) {
    return value;
  }

  if (value && typeof value.label === "string" && value.label) {
    return value.label;
  }

  if (value && typeof value.name === "string" && value.name) {
    return value.name;
  }

  return fallback;
}

function getInitialSongName(initialIdea) {
  if (!initialIdea) {
    return "";
  }

  if (typeof initialIdea.songName === "string") {
    return initialIdea.songName;
  }

  if (typeof initialIdea.song === "string") {
    return initialIdea.song;
  }

  if (initialIdea.song && typeof initialIdea.song.name === "string") {
    return initialIdea.song.name;
  }

  if (
    initialIdea.song &&
    typeof initialIdea.song.fileName === "string"
  ) {
    return initialIdea.song.fileName;
  }

  return "";
}

function getInitialSongUri(initialIdea) {
  if (!initialIdea) {
    return "";
  }

  if (typeof initialIdea.songUri === "string") {
    return initialIdea.songUri;
  }

  if (typeof initialIdea.audioUri === "string") {
    return initialIdea.audioUri;
  }

  if (initialIdea.song && typeof initialIdea.song.uri === "string") {
    return initialIdea.song.uri;
  }

  return "";
}

function formatFileSize(size) {
  if (!size || Number.isNaN(Number(size))) {
    return "";
  }

  const sizeInMb = Number(size) / 1024 / 1024;

  return `${sizeInMb.toFixed(2)} MB`;
}

async function saveIdeaToStorage(idea) {
  let savedIdeas = [];

  try {
    const existingValue = await AsyncStorage.getItem(STORAGE_KEY);

    if (existingValue) {
      const parsed = JSON.parse(existingValue);

      if (Array.isArray(parsed)) {
        savedIdeas = parsed;
      }
    }
  } catch (error) {
    console.log("Could not read saved ideas", error);
  }

  const existingIndex = savedIdeas.findIndex(
    (savedIdea) => String(savedIdea?.id) === String(idea.id)
  );

  let nextIdeas = [];

  if (existingIndex >= 0) {
    nextIdeas = savedIdeas.map((savedIdea, index) =>
      index === existingIndex ? idea : savedIdea
    );
  } else {
    nextIdeas = [idea, ...savedIdeas];
  }

  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(nextIdeas)
  );

  try {
    const pluralFunctionNames = [
      "saveIdeas",
      "updateIdeas",
      "setIdeas",
      "saveSavedIdeas",
    ];

    let serviceSaved = false;

    for (const functionName of pluralFunctionNames) {
      const saveFunction = ideaStorage[functionName];

      if (typeof saveFunction === "function") {
        await saveFunction(nextIdeas);
        serviceSaved = true;
        break;
      }
    }

    if (!serviceSaved) {
      const singleFunctionNames = [
        "saveIdea",
        "addIdea",
        "createIdea",
        "storeIdea",
        "saveSavedIdea",
      ];

      for (const functionName of singleFunctionNames) {
        const saveFunction = ideaStorage[functionName];

        if (typeof saveFunction === "function") {
          await saveFunction(idea);
          break;
        }
      }
    }
  } catch (error) {
    console.log("Idea service save skipped", error);
  }

  return idea;
}

function OptionChips(props) {
  const { title, options, value, onSelect } = props;

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>

      <View style={styles.chipWrap}>
        {options.map((option) => {
          const isSelected = value === option;

          return (
            <TouchableOpacity
              key={option}
              style={[
                styles.chip,
                isSelected && styles.chipSelected,
              ]}
              onPress={() => onSelect(option)}
              activeOpacity={0.85}
            >
              <Text
                style={[
                  styles.chipText,
                  isSelected && styles.chipTextSelected,
                ]}
              >
                {option}
             
