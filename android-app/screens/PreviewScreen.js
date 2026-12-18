import React, { useEffect, useRef, useState } from "react";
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
    )
  );

  const progressPercent =
    selectedDuration > 0
      ? Math.min(100, (elapsedSeconds / selectedDuration) * 100)
      : 0;

  useEffect(() => {
    if (!status.playing) return;

    const elapsed = (status.currentTime || 0) - hitterStartSeconds;

    if (elapsed >= selectedDuration) {
      player.pause();
      player.seekTo(hitterStartSeconds);
      hasStartedPreviewRef.current = false;
    }
  }, [
    status.currentTime,
    status.playing,
    selectedDuration,
    hitterStartSeconds,
    player,
  ]);

  const formatTime = (seconds) => {
    const safeSeconds = Math.max(0, Math.floor(seconds || 0));
    const minutes = Math.floor(safeSeconds / 60);
    const remainingSeconds = safeSeconds % 60;

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
  };

  const getSubjectText = () => {
    const value = String(combo).toLowerCase();

    if (value.includes("family")) return "the full family";
    if (value.includes("dog")) return "the dog";
    if (value.includes("cat")) return "the cat";
    return "the couple";
  };

  const getScenePlan = () => {
    const subject = getSubjectText();

    if (selectedDuration === 60) {
      return [
        {
          start: 0,
          end: 5,
          title: "Hook",
          description: `Close-up of ${subject} in ${attire} look. Strong first expression to stop the scroll.`,
        },
        {
          start: 5,
          end: 18,
          title: "Entry",
          description: `${subject} enters the scene with ${mood} mood. Slow camera push-in.`,
        },
        {
          start: 18,
          end: 35,
          title: "Build",
          description: `Emotion builds with small movements, eye contact and background motion.`,
        },
        {
          start: 35,
          end: 50,
          title: "Hitter Moment",
          description: `Main line moment: "${hitterLine}". Biggest expression and camera move here.`,
        },
        {
          start: 50,
          end: 60,
          title: "Loop Ending",
          description: `Soft ending pose that connects back to the first frame for replay loop.`,
        },
      ];
    }

    return [
      {
        start
