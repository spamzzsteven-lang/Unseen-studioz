import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import * as Clipboard from "expo-clipboard";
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

  const initialDuration =
    Number(
      getValue(
        idea.duration,
        idea.reelDuration,
        props.duration,
        props.reelDuration,
        45
      )
    ) === 60
      ? 60
      : 45;

  const [selectedDuration, setSelectedDuration] = useState(initialDuration);
  const [selectedCaptionIndex, setSelectedCaptionIndex] = useState(0);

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

  const hitterStartSeconds = getHitterStartSeconds();

  const elapsedSeconds = Math.max(
    0,
    Math.min(
      selectedDuration,
      (status.currentTime || 0) - hitterStartSeconds
