import React, { useEffect, useRef } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";

export default function PreviewScreen(props) {
  const idea = props.idea || props.draft || props.selectedIdea || {};

  const onBack = props.onBack || props.goBack || props.onClose;
  const onSave = props.onSave || props.onSaveIdea || props.saveIdea;

  const getValue = (...values) =>
    values.find(
      (value) => value !== undefined && value !== null && value !== ""
    );

  const combo = getValue(
    idea.combo,
    idea.series,
    props.combo,
    props.series,
    props.selectedCombo,
    props.selectedSeries,
    "Not selected"
  );

  const mood = getValue(
    idea.mood,
    props.mood,
    props.selectedMood,
    "Not selected"
  );

  const attire = getValue(
    idea.attire,
    props.attire,
    props.selectedAttire,
    "Not selected"
  );

  const songTitle = getValue(
    idea.songTitle,
    idea.title,
    props.songTitle,
    props.title,
    "Untitled song"
  );

  const bpm = getValue(idea.bpm, props.bpm, "Not set");

  const hitterLine = getValue(
    idea.hitterLine,
    idea.hitter,
    idea.lyricLine,
    props.hitterLine,
    props.hitter,
    "No hitter line added"
  );

  const hitterStart = getValue(
    idea.hitterStart,
    props.hitterStart,
    "Not set"
  );

  const songName = getValue(
    idea.songName,
    idea.fileName,
    idea.songFileName,
    props.songName,
    props.fileName,
    props.songFileName,
    "No song file selected"
  );

  const songUri = getValue(idea.songUri, props.songUri, null);

  const player = useAudioPlayer(songUri ? { uri: songUri } : null);
  const status = useAudioPlayerStatus(player);
  const hasStartedPreviewRef = useRef(false);

  useEffect(() => {
    hasStartedPreviewRef.current = false;
  }, [songUri]);

  const getHitterStartSeconds = () => {
    if (typeof hitterStart === "number") {
      return Math.max(0, hitterStart);
    }

    const value = String(hitterStart).trim();

    if (!value || value.toLowerCase() === "not set") {
      return 0;
    }

    if (value.includes(":")) {
      const parts = value.split(":").map((part) => Number(part));

      if (parts.some((part) => Number.isNaN(part))) {
        return 0;
      }

      return Math.max(
        0,
        parts.reduce((total, part) => total * 60 + part, 0)
      );
    }

    const seconds = Number(value);
    return Number.isNaN(seconds) ? 0 : Math.max(0, seconds);
  };

  const handlePlayPreview = async () => {
    if (!songUri) return;

    if (status.playing) {
      player.pause();
      return;
    }

    if (!hasStartedPreviewRef.current || status.didJustFinish) {
      await player.seekTo(getHitterStartSeconds());
      hasStartedPreviewRef.current = true;
    }

    player.play();
  };

  const handleSave = () => {
    if (!onSave) return;

    onSave({
      ...idea,
      combo,
      series: combo,
      mood,
      attire,
      songTitle,
      bpm,
      hitterLine,
      hitterStart,
      songName,
      songUri,
    });
  };

  const getPreviewEmoji = () => {
    const value = String(combo).toLowerCase();

    if (value.includes("dog") || value.includes("coco")) return "🐶";
    if (value.includes("cat") || value.includes("luna")) return "🐱";
    if (value.includes("family")) return "👨‍👩‍👧🐶🐱";
    return "💑";
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>Reel Preview</Text>
        <Text style={styles.subHeading}>
          Check the look, mood and song before saving.
        </Text>

        <View style={styles.previewCard}>
          <Text style={styles.previewEmoji}>{getPreviewEmoji()}</Text>
          <Text style={styles.previewCombo}>{combo}</Text>
          <Text style={styles.previewMeta}>
            {mood} • {attire}
          </Text>

          <View style={styles.hitterBox}>
            <Text style={styles.hitterLabel}>Hitter Line</Text>
            <Text style={styles.hitterText}>"{hitterLine}"</Text>
            <Text style={styles.hitterStart}>
              Starts at: {hitterStart}
            </Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Song</Text>
          <Text style={styles.infoValue}>{songTitle}</Text>

          <Text style={styles.infoLabel}>BPM</Text>
          <Text style={styles.infoValue}>{bpm}</Text>

          <Text style={styles.infoLabel}>Song File</Text>
          <Text style={styles.infoValue}>{songName}</Text>
        </View>

       
