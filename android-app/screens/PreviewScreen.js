import React, { useEffect, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { CHARACTER_COMBOS } from "../data/characters";
import { MOODS, REEL_RULES } from "../data/options";

export default function PreviewScreen({ idea, onBack, onSaveIdea, onExport }) {
  const reelIdea = idea || {
    combo: "Couple",
    comboId: "couple",
    mood: "Fun Party",
    moodId: "fun",
    attire: "Party",
    attireId: "party",
    lyrics: "",
    songTitle: "",
    songFileName: "",
    songUri: "",
    bpm: null,
    hitterStart: null,
    hitterEnd: null,
  };

  const selectedCombo =
    CHARACTER_COMBOS.find((combo) => combo.id === reelIdea.comboId) ||
    CHARACTER_COMBOS.find((combo) => combo.label === reelIdea.combo) ||
    CHARACTER_COMBOS[0];

  const selectedMood =
    MOODS.find((mood) => mood.id === reelIdea.moodId) ||
    MOODS.find((mood) => mood.label === reelIdea.mood) ||
    MOODS[0];

  const lyricLines = reelIdea.lyrics
    ? reelIdea.lyrics.split("\n").map((line) => line.trim()).filter(Boolean)
    : [];

  const beatMs = reelIdea.bpm ? Math.round(60000 / reelIdea.bpm) : 650;
  const hitterDuration =
    reelIdea.hitterStart !== null &&
    reelIdea.hitterStart !== undefined &&
    reelIdea.hitterEnd !== null &&
    reelIdea.hitterEnd !== undefined
      ? reelIdea.hitterEnd - reelIdea.hitterStart
      : null;

  const [isPlaying, setIsPlaying] = useState(false);
  const [tick, setTick] = useState(0);
  const [message, setMessage] = useState("Preview only, no export yet");

  useEffect(() => {
    if (!isPlaying) {
      return undefined;
    }

    const timer = setInterval(() => {
      setTick((oldTick) => oldTick + 1);
    }, beatMs);

    return () => clearInterval(timer);
  }, [isPlaying, beatMs]);

  const beatIndex = tick % 4;
  const lyricIndex = lyricLines.length
    ? Math.floor(tick / 2) % lyricLines.length
    : 0;
  const currentLyric = lyricLines.length
    ? lyricLines[lyricIndex]
    : "Your hitter line will pop here";

  function handleSaveIdea() {
    if (onSaveIdea) {
      onSaveIdea(reelIdea);
      return;
    }
    setMessage("Save idea connection is coming later");
  }

  function handleExport() {
    if (onExport) {
      onExport(reelIdea);
      return;
    }
    setMessage("Export engine is coming later");
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <Pressable style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>‹ Back to Edit</Text>
      </Pressable>

      <Text style={styles.badge}>PREVIEW</Text>
      <Text style={styles.title}>Reel Preview</Text>
      <Text style={styles.subtitle}>
        Vertical 9:16 frame. Beat dots move on your BPM speed.
      </Text>

      <View
        style={[
          styles.reelFrame,
          { backgroundColor: selectedMood.background },
        ]}
      >
        <View style={styles.frameTopRow}>
          <Text style={styles.frameBadge}>{reelIdea.mood}</Text>
          <Text style={styles.frameBadge}>{reelIdea.attire}</Text>
        </View>

        <View style={styles.frameCenter}>
          <Text style={styles.comboEmoji}>{selectedCombo.emoji}</Text>
          <Text style={styles.comboLabel}>{reelIdea.combo}</Text>
          <Text style={styles.frameNote}>Same faces, animated on beat</Text>
          {reelIdea.songTitle ? (
            <Text style={
