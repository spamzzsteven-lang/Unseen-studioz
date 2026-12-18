import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import * as DocumentPicker from "expo-document-picker";
import { CHARACTER_COMBOS as COMBOS } from "../data/characters";
import { ATTIRES, MOODS } from "../data/options";

function findOption(options, label, fallbackIndex) {
  return options.find((option) => option.label === label) || options[fallbackIndex];
}

export default function CreateReelScreen({ initialIdea, onBack, onPreview }) {
  const [combo, setCombo] = useState(() =>
    findOption(COMBOS, initialIdea?.combo, 0)
  );
  const [mood, setMood] = useState(() =>
    findOption(MOODS, initialIdea?.mood, 0)
  );
  const [attire, setAttire] = useState(() =>
    findOption(ATTIRES, initialIdea?.attire, 2)
  );
  const [lyrics, setLyrics] = useState(initialIdea?.lyrics || "");
  const [songTitle, setSongTitle] = useState(initialIdea?.songTitle || "");
  const [songFileName, setSongFileName] = useState(
    initialIdea?.songFileName || ""
  );
  const [songUri, setSongUri] = useState(initialIdea?.songUri || "");
  const [bpm, setBpm] = useState(
    initialIdea?.bpm ? String(initialIdea.bpm) : ""
  );
  const [hitterStart, setHitterStart] = useState(
    initialIdea?.hitterStart !== null && initialIdea?.hitterStart !== undefined
      ? String(initialIdea.hitterStart)
      : ""
  );
  const [hitterEnd, setHitterEnd] = useState(
    initialIdea?.hitterEnd !== null && initialIdea?.hitterEnd !== undefined
      ? String(initialIdea.hitterEnd)
      : ""
  );
  const [message, setMessage] = useState(
    initialIdea ? "Editing your reel idea" : "Pick combo, mood and attire"
  );

  function renderOptions(options, selected, setSelected) {
    return (
      <View style={styles.optionGrid}>
        {options.map((option) => {
          const isSelected = selected.id === option.id;
          return (
            <Pressable
              key={option.id}
              style={[styles.optionCard, isSelected && styles.optionSelected]}
              onPress={() => setSelected(option)}
            >
              <Text style={styles.optionEmoji}>{option.emoji}</Text>
              <Text
                style={[
                  styles.optionText,
                  isSelected && styles.optionTextSelected,
                ]}
              >
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    );
  }

  async function handlePickSong() {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ["audio/*"],
        copyToCacheDirectory: true,
        multiple: false,
      });

      if (result.canceled) {
        setMessage("Song selection cancelled");
        return;
      }

      const asset = result.assets && result.assets[0];
      if (!asset) {
        setMessage("No song file selected");
        return;
      }

      const fileName = asset.name || "Selected song";
      setSongFileName(fileName);
      setSongUri(asset.uri || "");

      if (!songTitle.trim()) {
        setSongTitle(fileName.replace(/\.[^/.]+$/, ""));
      }

      setMessage("Song selected from phone");
    } catch (error) {
      setMessage("Could not open song picker, try again");
    }
  }

  function handlePreview() {
    const bpmNumber = bpm.trim() ? Number(bpm) : null;
    const startNumber = hitterStart.trim() ? Number(hitterStart) : null;
    const endNumber = hitterEnd.trim() ? Number(hitterEnd) : null;

    if (bpmNumber !== null && (Number.isNaN(bpmNumber) || bpmNumber < 40 || bpmNumber > 220)) {
      setMessage("BPM must be between 40 and 220");
      return;
    }

    if ((startNumber === null) !== (endNumber === null)) {
      setMessage("Enter both hitter start and end seconds");
      return;
    }

    if (startNumber !== null && endNumber !== null) {
      const duration = endNumber - startNumber;
      if (Number.isNaN(duration) || duration < 45 || duration > 60) {
        setMessage("Hitter section must be 45 to 60 seconds");
        return;
      }
    }

    const reelIdea = {
      combo: combo.label,
      comboId: combo.id,
      characterIds: combo.characterIds,
      mood: mood.label,
      moodId: mood.id,
      attire: attire.label,
      attireId: attire.id,
      lyrics: lyrics.trim(),
      songTitle: songTitle.trim(),
      songFileName,
      songUri,
      bpm: bpmNumber,
      hitterStart: startNumber,
      hitterEnd: endNumber,
   
